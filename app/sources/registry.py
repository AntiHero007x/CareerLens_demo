import re
from pathlib import Path

LOGOS_DIR = Path(__file__).resolve().parent.parent / 'static' / 'logos'

SOURCE_REGISTRY = [
    {'source': 'greenhouse', 'board': 'stripe', 'company': 'Stripe', 'slug': 'stripe', 'domain': 'stripe.com'},
    {'source': 'greenhouse', 'board': 'cloudflare', 'company': 'Cloudflare', 'slug': 'cloudflare', 'domain': 'cloudflare.com'},
    {'source': 'greenhouse', 'board': 'anthropic', 'company': 'Anthropic', 'slug': 'anthropic', 'domain': 'anthropic.com'},
    {'source': 'greenhouse', 'board': 'figma', 'company': 'Figma', 'slug': 'figma', 'domain': 'figma.com'},
    {'source': 'greenhouse', 'board': 'databricks', 'company': 'Databricks', 'slug': 'databricks', 'domain': 'databricks.com'},
    {'source': 'greenhouse', 'board': 'airbnb', 'company': 'Airbnb', 'slug': 'airbnb', 'domain': 'airbnb.com'},
    {'source': 'greenhouse', 'board': 'discord', 'company': 'Discord', 'slug': 'discord', 'domain': 'discord.com'},
    {'source': 'greenhouse', 'board': 'vercel', 'company': 'Vercel', 'slug': 'vercel', 'domain': 'vercel.com'},
    {'source': 'lever', 'board': 'spotify', 'company': 'Spotify', 'slug': 'spotify', 'domain': 'spotify.com'},
    {'source': 'ashby', 'board': 'ramp', 'company': 'Ramp', 'slug': 'ramp', 'domain': 'ramp.com'},
    {'source': 'ashby', 'board': 'openai', 'company': 'OpenAI', 'slug': 'openai', 'domain': 'openai.com'},
    {'source': 'ashby', 'board': 'notion', 'company': 'Notion', 'slug': 'notion', 'domain': 'notion.so'},
    {'source': 'ashby', 'board': 'linear', 'company': 'Linear', 'slug': 'linear', 'domain': 'linear.app'},
    {'source': 'ashby', 'board': 'perplexity', 'company': 'Perplexity', 'slug': 'perplexity', 'domain': 'perplexity.ai'},
    {'source': 'workable', 'board': 'hsi-1', 'company': 'HSI', 'slug': 'hsi', 'domain': 'hsi.com'},
]


def slugify(name: str) -> str:
    return re.sub(r'[^a-z0-9]+', '-', str(name or '').strip().lower()).strip('-')


def logo_path(company: str, board: str | None = None, logos_dir: Path = LOGOS_DIR) -> Path | None:
    if not logos_dir.is_dir():
        return None
    candidates = [slugify(company)]
    if board:
        board_slug = slugify(board)
        if board_slug and board_slug not in candidates:
            candidates.append(board_slug)
    for slug in candidates:
        if not slug:
            continue
        for ext in ('svg', 'png'):
            candidate = logos_dir / f'{slug}.{ext}'
            if candidate.is_file():
                return candidate
    return None


def logo_url(company: str, board: str | None = None, logos_dir: Path = LOGOS_DIR) -> str | None:
    path = logo_path(company, board=board, logos_dir=logos_dir)
    return f'/static/logos/{path.name}' if path else None


def available_logos(logos_dir: Path = LOGOS_DIR) -> dict[str, str]:
    if not logos_dir.is_dir():
        return {}
    logos: dict[str, str] = {}
    for ext in ('png', 'svg'):
        for path in sorted(logos_dir.glob(f'*.{ext}')):
            if path.is_file():
                logos[path.stem] = f'/static/logos/{path.name}'
    return logos
