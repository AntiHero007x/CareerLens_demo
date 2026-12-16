from io import BytesIO
import httpx
from PIL import Image

from app.sources.registry import logo_path, logo_url, slugify
from scripts.fetch_logos import fetch_company_logo


def _png_bytes(size):
    buf = BytesIO()
    Image.new('RGBA', (size, size), (11, 21, 25, 255)).save(buf, format='PNG')
    return buf.getvalue()


def test_logo_lookup_prefers_existing_files_and_returns_none_when_missing(tmp_path):
    (tmp_path / 'stripe.png').write_bytes(_png_bytes(64))
    (tmp_path / 'ramp.svg').write_text('<svg/>')

    assert slugify('HSI Inc.') == 'hsi-inc'
    assert logo_path('Stripe', logos_dir=tmp_path) == tmp_path / 'stripe.png'
    assert logo_url('Stripe', logos_dir=tmp_path) == '/static/logos/stripe.png'
    assert logo_url('Ramp', logos_dir=tmp_path) == '/static/logos/ramp.svg'
    assert logo_url('Unknown Co', logos_dir=tmp_path) is None


def test_fetch_logo_never_overwrites_and_rejects_under_64px(tmp_path):
    (tmp_path / 'existing.svg').write_text('<svg>keep</svg>')
    small_png = _png_bytes(32)
    large_png = _png_bytes(128)

    def handler(request):
        url = str(request.url)
        if url == 'https://small.example/':
            return httpx.Response(200, text='<link rel="icon" href="/icon.png">')
        if url == 'https://small.example/icon.png':
            return httpx.Response(200, content=small_png, headers={'content-type': 'image/png'})
        if url == 'https://small.example/favicon.ico':
            return httpx.Response(404)
        if url == 'https://good.example/':
            return httpx.Response(200, text='<link rel="apple-touch-icon" href="/apple.png">')
        if url == 'https://good.example/apple.png':
            return httpx.Response(200, content=large_png, headers={'content-type': 'image/png'})
        return httpx.Response(404)

    with httpx.Client(transport=httpx.MockTransport(handler), follow_redirects=True) as client:
        status_keep, _ = fetch_company_logo(client, {'company': 'Existing', 'slug': 'existing', 'domain': 'existing.example'}, tmp_path)
        assert status_keep == 'ok'
        assert (tmp_path / 'existing.svg').read_text() == '<svg>keep</svg>'

        status_rej, _ = fetch_company_logo(client, {'company': 'Small', 'slug': 'small', 'domain': 'small.example'}, tmp_path)
        assert status_rej == 'rejected'
        assert not (tmp_path / 'small.png').exists()

        status_ok, _ = fetch_company_logo(client, {'company': 'Good', 'slug': 'good', 'domain': 'good.example'}, tmp_path)
        assert status_ok == 'ok'
        assert (tmp_path / 'good.png').is_file()
