"""Durable, per-account workspace snapshots for serverless deployments.

Vercel Functions only provide temporary local filesystems. A private Blob store
holds the SQLite database and the PDFs together; a short distributed lease
prevents two invocations for one account from overwriting each other's state.
"""
import asyncio
import hashlib
import io
import os
import shutil
import tarfile
import time
from dataclasses import dataclass
from pathlib import Path, PurePosixPath
from uuid import uuid4


LEASE_SECONDS = 300
SNAPSHOT_ROOT = "careerlens/workspaces"


class WorkspaceBusy(Exception):
    pass


@dataclass
class WorkspaceLease:
    pathname: str
    etag: str


class BlobWorkspace:
    def __init__(self, base_dir: Path):
        self.base_dir = Path(base_dir)

    @property
    def enabled(self):
        # Never silently use an invocation-local filesystem for signed-in
        # Vercel users. Missing credentials should produce a visible 503.
        return os.getenv("VERCEL") == "1"

    def directory(self, uid):
        account = hashlib.sha256(str(uid).encode("utf-8")).hexdigest()
        path = self.base_dir / "users" / account
        (path / "uploads").mkdir(parents=True, exist_ok=True, mode=0o700)
        (path / "resumes").mkdir(parents=True, exist_ok=True, mode=0o700)
        path.chmod(0o700)
        return account, path

    @staticmethod
    def _blob():
        try:
            from vercel import blob
        except ImportError as exc:
            raise RuntimeError("Durable resume storage is unavailable. Please try again later.") from exc
        return blob

    async def acquire(self, account):
        blob = self._blob()
        pathname = f"{SNAPSHOT_ROOT}/{account}/lease"
        deadline = time.monotonic() + 5
        while True:
            try:
                lease = await blob.put_blob(pathname, uuid4().hex.encode(),
                                            access="private", content_type="text/plain")
                return WorkspaceLease(pathname, lease.etag)
            except Exception:
                try:
                    existing = await blob.head_blob(pathname)
                except blob.BlobNotFoundError:
                    if time.monotonic() >= deadline:
                        raise WorkspaceBusy("Your workspace is busy. Please retry in a moment.")
                    await asyncio.sleep(0.15)
                    continue
                age = time.time() - existing.uploaded_at.timestamp()
                if age > LEASE_SECONDS:
                    try:
                        await blob.delete_blob(pathname, if_match=existing.etag)
                    except blob.BlobPreconditionFailedError:
                        pass
                    continue
                if time.monotonic() >= deadline:
                    raise WorkspaceBusy("Your workspace is busy. Please retry in a moment.")
                await asyncio.sleep(0.2)

    async def release(self, lease):
        blob = self._blob()
        try:
            await blob.delete_blob(lease.pathname, if_match=lease.etag)
        except blob.BlobNotFoundError:
            pass
        except blob.BlobPreconditionFailedError:
            pass

    async def restore(self, account, directory):
        blob = self._blob()
        pathname = f"{SNAPSHOT_ROOT}/{account}/snapshot.tar.gz"
        for name in ("careerlens.sqlite3", "careerlens.sqlite3-wal", "careerlens.sqlite3-shm"):
            (directory / name).unlink(missing_ok=True)
        for name in ("uploads", "resumes"):
            shutil.rmtree(directory / name, ignore_errors=True)
            (directory / name).mkdir(parents=True, exist_ok=True, mode=0o700)
        try:
            snapshot = await blob.get_blob(pathname, access="private")
        except blob.BlobNotFoundError:
            return
        # Extract each regular file separately. Never trust archive paths or
        # file types, even though this snapshot is written by our own service.
        with tarfile.open(fileobj=io.BytesIO(snapshot.body), mode="r:gz") as archive:
            for member in archive.getmembers():
                relative = PurePosixPath(member.name)
                if relative.is_absolute() or not relative.parts or any(part in ("", ".", "..") for part in relative.parts):
                    continue
                if relative.parts[0] not in {"careerlens.sqlite3", "uploads", "resumes"} or not member.isfile():
                    continue
                target = directory.joinpath(*relative.parts)
                target.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
                source = archive.extractfile(member)
                if source is None:
                    continue
                with source, target.open("wb") as output:
                    while chunk := source.read(64 * 1024):
                        output.write(chunk)
                target.chmod(0o600)

    async def save(self, account, directory):
        blob = self._blob()
        buffer = io.BytesIO()
        with tarfile.open(fileobj=buffer, mode="w:gz") as archive:
            for relative in ("careerlens.sqlite3", "uploads", "resumes"):
                path = directory / relative
                if path.is_file():
                    archive.add(path, arcname=relative, recursive=False)
                elif path.is_dir():
                    for child in sorted(path.rglob("*")):
                        if child.is_file() and not child.is_symlink():
                            archive.add(child, arcname=child.relative_to(directory).as_posix(), recursive=False)
        await blob.put_blob(f"{SNAPSHOT_ROOT}/{account}/snapshot.tar.gz", buffer.getvalue(),
                            access="private", content_type="application/gzip", allow_overwrite=True)
