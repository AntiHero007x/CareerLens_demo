"""Fetch local company logo PNGs for companies in the source registry.

Run manually when adding or refreshing companies. Never called at runtime.
"""
from io import BytesIO
from pathlib import Path
import re
import sys
from urllib.parse import urljoin

from bs4 import BeautifulSoup
import httpx
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app.sources.registry import LOGOS_DIR, SOURCE_REGISTRY, slugify  # noqa: E402

MIN_PX = 64
HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/*,*/*;q=0.8',
}


def parse_size(sizes_attr: str | None) -> int:
    if not sizes_attr:
        return 0
    best = 0
    for token in str(sizes_attr).split():
        m = re.match(r'^(\d+)[xX](\d+)$', token.strip())
        if m:
            best = max(best, min(int(m.group(1)), int(m.group(2))))
    return best


def collect_candidates(html_text: str, base_url: str) -> list[str]:
    soup = BeautifulSoup(html_text, 'html.parser')
    apple_icons: list[tuple[int, str]] = []
    link_icons: list[tuple[int, str]] = []

    for tag in soup.find_all('link'):
        href = tag.get('href')
        if not href:
            continue
        rels = [r.lower() for r in (tag.get('rel') or [])]
        full_url = urljoin(base_url, str(href).strip())
        size = parse_size(tag.get('sizes'))
        if any(r in ('apple-touch-icon', 'apple-touch-icon-precomposed') for r in rels):
            apple_icons.append((size, full_url))
        elif 'icon' in rels:
            link_icons.append((size, full_url))

    apple_icons.sort(key=lambda item: item[0], reverse=True)
    link_icons.sort(key=lambda item: item[0], reverse=True)

    ordered: list[str] = []
    for _, url in apple_icons + link_icons:
        if url not in ordered:
            ordered.append(url)
    favicon = urljoin(base_url, '/favicon.ico')
    if favicon not in ordered:
        ordered.append(favicon)
    return ordered


def decode_raster_image(raw: bytes) -> Image.Image | None:
    try:
        img = Image.open(BytesIO(raw))
        # For ICO files, pick the largest available size frame if present
        sizes = img.info.get('sizes')
        if sizes and len(sizes) > 1:
            largest = max(sizes, key=lambda s: s[0] * s[1])
            try:
                img.size  # ensure loaded
                img = Image.open(BytesIO(raw))
                if hasattr(img, 'ico'):
                    img = img.ico.getimage(largest)
            except Exception:
                pass
        img.load()
        return img
    except Exception:
        return None


def fetch_company_logo(client: httpx.Client, entry: dict, logos_dir: Path) -> tuple[str, str]:
    slug = entry.get('slug') or slugify(entry['company'])
    domain = entry.get('domain', '').strip()
    for ext in ('png', 'svg'):
        existing = logos_dir / f'{slug}.{ext}'
        if existing.is_file():
            return 'ok', f'exists ({existing.name})'

    if not domain:
        return 'failed', 'no domain configured'

    homepage_url = f'https://{domain}/'
    try:
        resp = client.get(homepage_url)
        resp.raise_for_status()
        candidates = collect_candidates(resp.text, str(resp.url))
    except Exception as exc:
        candidates = [urljoin(homepage_url, '/favicon.ico')]
        fetch_err = str(exc)
    else:
        fetch_err = ''

    rejected_reasons: list[str] = []
    last_error = fetch_err
    for url in candidates:
        try:
            r = client.get(url)
            r.raise_for_status()
            ctype = r.headers.get('content-type', '').lower()
            if 'svg' in ctype or url.lower().split('?')[0].endswith('.svg'):
                continue
            img = decode_raster_image(r.content)
            if img is None:
                last_error = f'unreadable image at {url}'
                continue
            w, h = img.size
            if w < MIN_PX or h < MIN_PX:
                rejected_reasons.append(f'{w}x{h} (<{MIN_PX}px) from {url}')
                continue
            out = logos_dir / f'{slug}.png'
            img.convert('RGBA').save(out, format='PNG')
            return 'ok', f'saved {w}x{h} -> {out.name}'
        except Exception as exc:
            last_error = str(exc)

    if rejected_reasons:
        return 'rejected', rejected_reasons[0]
    return 'failed', last_error or 'no usable icon found'


def main() -> int:
    LOGOS_DIR.mkdir(parents=True, exist_ok=True)
    rows: list[tuple[str, str, str, str, str]] = []
    counts = {'ok': 0, 'failed': 0, 'rejected': 0}

    with httpx.Client(timeout=15, follow_redirects=True, headers=HEADERS) as client:
        for entry in SOURCE_REGISTRY:
            slug = entry.get('slug') or slugify(entry['company'])
            status, detail = fetch_company_logo(client, entry, LOGOS_DIR)
            counts[status] += 1
            rows.append((entry['company'], entry.get('domain', ''), slug, status, detail))

    headers = ('Company', 'Domain', 'Slug', 'Status', 'Detail')
    widths = [max(len(h), *(len(r[i]) for r in rows)) for i, h in enumerate(headers)]
    fmt = '  '.join(f'{{:<{w}}}' for w in widths)
    print(fmt.format(*headers))
    print(fmt.format(*('-' * w for w in widths)))
    for row in rows:
        print(fmt.format(*row))
    print()
    print(f"Summary: ok={counts['ok']}  failed={counts['failed']}  rejected={counts['rejected']}")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
