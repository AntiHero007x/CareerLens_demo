from functools import lru_cache
import os
from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DATA_DIR = Path('/tmp/careerlens') if os.getenv('VERCEL') == '1' else ROOT / 'data'


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=ROOT / '.env', extra='ignore')
    gemini_api_key: str = ''
    gemini_api_keys: str = ''
    gemini_model: str = 'gemini-3.1-flash-lite'
    greenhouse_boards: str = 'stripe,cloudflare,anthropic,figma,databricks,airbnb,discord,vercel'
    lever_boards: str = 'spotify'
    ashby_boards: str = 'ramp,openai,notion,linear,perplexity'
    workable_boards: str = 'hsi-1'
    firebase_project_id: str = ''
    firebase_api_key: str = ''
    firebase_auth_domain: str = ''
    firebase_app_id: str = ''
    firebase_github_enabled: bool = False
    data_dir: Path = DEFAULT_DATA_DIR

    def gemini_keys(self):
        values = [self.gemini_api_key, *self.gemini_api_keys.split(',')]
        return list(dict.fromkeys(v.strip() for v in values if v.strip()))

    def prepare(self):
        self.data_dir = self.data_dir.resolve()
        self.data_dir.mkdir(parents=True, exist_ok=True)
        self.data_dir.chmod(0o700)
        for folder in ('uploads', 'resumes'):
            (self.data_dir / folder).mkdir(parents=True, exist_ok=True)
            (self.data_dir / folder).chmod(0o700)
        return self


@lru_cache
def get_settings():
    return Settings().prepare()
