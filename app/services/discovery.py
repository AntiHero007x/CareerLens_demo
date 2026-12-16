import asyncio
import re
import unicodedata
import httpx
from urllib.parse import urlsplit, urlunsplit, parse_qsl, urlencode

from app.services.scoring import contains_skill
from app.sources import ashby, greenhouse, lever, workable

BOARD_CACHE_TTL = 90
_BOARD_CACHE = {}

STOP = {'a', 'an', 'and', 'the', 'for', 'of', 'in', 'at', 'to', 'with', 'senior', 'staff', 'principal'}
EXPANSIONS = {'developer': {'developer', 'engineer', 'engineering'},
              'engineer': {'developer', 'engineer', 'engineering'},
              'engineering': {'developer', 'engineer', 'engineering'},
              'software': {'software', 'backend', 'frontend', 'fullstack', 'full-stack', 'swe', 'sde'},
              'swe': {'software', 'engineer', 'developer', 'swe', 'sde'},
              'sde': {'software', 'engineer', 'developer', 'swe', 'sde'},
              'backend': {'backend', 'back-end', 'server', 'software'},
              'back-end': {'backend', 'back-end', 'back', 'end', 'server', 'software'},
              'frontend': {'frontend', 'front-end', 'ui', 'software'},
              'front-end': {'frontend', 'front-end', 'front', 'end', 'ui', 'software'},
              'qa': {'qa', 'quality', 'assurance', 'test', 'testing'},
              'tester': {'tester', 'test', 'testing', 'qa', 'quality'},
              'analyst': {'analyst', 'analytics'},
              'designer': {'designer', 'design'},
              'design': {'designer', 'design'},
              'scientist': {'scientist', 'science'},
              'science': {'scientist', 'science'},
              'manager': {'manager', 'management'},
              'management': {'manager', 'management'},
              'consultant': {'consultant', 'consulting'},
              'consulting': {'consultant', 'consulting'},
              'devops': {'devops', 'platform', 'infrastructure', 'reliability', 'sre'},
              'sre': {'devops', 'platform', 'infrastructure', 'reliability', 'sre'},
              'intern': {'intern', 'internship'},
              'internship': {'intern', 'internship'},
              'junior': {'junior', 'entry', 'graduate', 'new', 'grad'},
              'entry': {'entry', 'junior', 'graduate', 'new', 'grad', 'entry-level'},
              'entry-level': {'entry', 'junior', 'graduate', 'new', 'grad', 'entry-level'},
              'fresher': {'fresher', 'entry', 'junior', 'graduate'},
              'ai': {'ai', 'machine', 'learning', 'ml', 'intelligence'},
              'ml': {'ai', 'machine', 'learning', 'ml'},
              'machine': {'machine', 'ai', 'ml'},
              'learning': {'learning', 'ai', 'ml'}}


# Groups of equivalent location names. A query part that matches any variant
# also matches every other variant in its group (for example UK <-> London).
LOCATION_GROUPS = [
    ('remote', ('remote', 'work from home', 'work remotely', 'anywhere', 'distributed', 'wfh')),
    ('new york', ('new york', 'new york city', 'nyc', 'ny')),
    ('california', ('california', 'ca')),
    ('texas', ('texas', 'tx')),
    ('washington', ('washington', 'wa')),
    ('massachusetts', ('massachusetts', 'ma')),
    ('illinois', ('illinois', 'il')),
    ('colorado', ('colorado', 'co')),
    ('georgia', ('georgia', 'ga')),
    ('florida', ('florida', 'fl')),
    ('virginia', ('virginia', 'va')),
    ('san francisco', ('san francisco', 'sf', 'bay area', 'oakland', 'san jose', 'palo alto', 'mountain view', 'sunnyvale', 'santa clara', 'cupertino', 'menlo park', 'redwood city', 'san mateo', 'fremont', 'milpitas', 'berkeley')),
    ('seattle', ('seattle', 'bellevue', 'redmond', 'kirkland', 'tacoma')),
    ('los angeles', ('los angeles', 'la', 'santa monica', 'irvine', 'culver city')),
    ('united kingdom', ('united kingdom', 'uk', 'england', 'scotland', 'wales', 'london', 'manchester', 'edinburgh', 'cambridge', 'oxford', 'bristol', 'leeds', 'birmingham', 'glasgow')),
    ('united states', ('united states', 'usa', 'us', 'u s', 'u s a', 'america')),
    ('united arab emirates', ('united arab emirates', 'uae', 'dubai', 'abu dhabi')),
    ('canada', ('canada', 'toronto', 'vancouver', 'montreal', 'ottawa', 'waterloo', 'calgary')),
    ('germany', ('germany', 'berlin', 'munich', 'frankfurt', 'hamburg', 'cologne', 'stuttgart')),
    ('ireland', ('ireland', 'dublin', 'cork', 'galway')),
    ('france', ('france', 'paris', 'lyon')),
    ('switzerland', ('switzerland', 'zurich', 'geneva', 'basel')),
    ('australia', ('australia', 'sydney', 'melbourne', 'brisbane', 'perth', 'adelaide')),
    ('netherlands', ('netherlands', 'amsterdam', 'rotterdam', 'utrecht', 'eindhoven')),
    ('india', ('india', 'bengaluru', 'bangalore', 'hyderabad', 'pune', 'mumbai', 'delhi', 'new delhi', 'gurgaon', 'gurugram', 'noida', 'chennai', 'kolkata', 'ahmedabad')),
    ('singapore', ('singapore',)),
    ('japan', ('japan', 'tokyo', 'osaka')),
]
US_STATE_NAMES = {'alabama', 'alaska', 'arizona', 'arkansas', 'california', 'colorado', 'connecticut', 'delaware',
                  'florida', 'georgia', 'hawaii', 'idaho', 'illinois', 'indiana', 'iowa', 'kansas', 'kentucky',
                  'louisiana', 'maine', 'maryland', 'massachusetts', 'michigan', 'minnesota', 'mississippi',
                  'missouri', 'montana', 'nebraska', 'nevada', 'new hampshire', 'new jersey', 'new mexico',
                  'new york', 'north carolina', 'north dakota', 'ohio', 'oklahoma', 'oregon', 'pennsylvania',
                  'rhode island', 'south carolina', 'south dakota', 'tennessee', 'texas', 'utah', 'vermont',
                  'virginia', 'washington', 'west virginia', 'wisconsin', 'wyoming', 'district of columbia',
                  'san francisco', 'new york city', 'nyc', 'seattle', 'austin', 'boston', 'chicago',
                  'los angeles', 'santa clara', 'sunnyvale', 'mountain view', 'palo alto', 'san jose'}
US_STATE_ABBRS = {'al', 'ak', 'az', 'ar', 'ca', 'co', 'ct', 'de', 'fl', 'ga', 'hi', 'id', 'ia', 'ks', 'ky', 'la', 'me',
                  'md', 'ma', 'mi', 'mn', 'ms', 'mo', 'mt', 'ne', 'nv', 'nh', 'nj', 'nm', 'ny', 'nc', 'nd', 'oh', 'ok',
                  'or', 'pa', 'ri', 'sc', 'sd', 'tn', 'tx', 'ut', 'vt', 'va', 'wa', 'wv', 'wi', 'wy', 'dc'}


def normalize_location(text):
    value = unicodedata.normalize('NFKD', str(text or '')).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', ' ', value).strip()


def has_word(normalized_text, phrase):
    return bool(re.search(r'(?<![a-z0-9])' + re.escape(phrase) + r'(?![a-z0-9])', normalized_text))


def has_us_state(location, normalized_text=None):
    # Match state codes only after a comma or bracket so words like "in" do not count.
    for match in re.finditer(r'(?:,\s*|\(\s*)([A-Za-z]{2})(?![A-Za-z])', str(location or '')):
        if match.group(1).lower() in US_STATE_ABBRS:
            return True
    text = normalized_text if normalized_text is not None else normalize_location(location)
    return any(has_word(text, name) for name in US_STATE_NAMES)


def location_matches(location, query):
    raw = str(location or '')
    text = normalize_location(raw)
    # OR is also the normal postal abbreviation for Oregon ("Portland, OR").
    parts = [p.strip() for p in re.split(r'[,/|;]', str(query or '')) if p.strip()]
    if not parts:
        return True
    for part in parts:
        normalized = normalize_location(part)
        if not normalized:
            continue
        aliases = {'nyc': ('nyc', 'new york city'), 'new york city': ('new york city', 'nyc'),
                   'bangalore': ('bangalore', 'bengaluru'), 'bengaluru': ('bengaluru', 'bangalore'),
                   'mumbai': ('mumbai', 'bombay'), 'bombay': ('bombay', 'mumbai')}
        variants = aliases.get(normalized, (normalized,))
        group = next(((name, names) for name, names in LOCATION_GROUPS if normalized in names), None)
        broad_aliases = US_STATE_ABBRS | {'uk', 'usa', 'us', 'u s', 'u s a', 'america', 'uae'}
        if group and (normalized == group[0] or normalized in broad_aliases):
            variants = group[1]
        elif group and group[0] == 'san francisco' and normalized in {'sf', 'bay area'}:
            variants = group[1]
        for variant in variants:
            if has_word(text, variant):
                return True
            if variant in ('us', 'usa', 'u s', 'u s a', 'united states', 'america') and has_us_state(raw, text):
                return True
    return False


def role_terms(role):
    terms = set()
    tokens = re.findall(r'[a-z0-9+#-]+', role.lower())
    for token in tokens:
        if token not in STOP:
            terms.update(EXPANSIONS.get(token, {token}))
    phrases = ' '.join(tokens)
    if re.search(r'\bfront[-\s]+end\b', phrases):
        terms.update(EXPANSIONS['frontend'])
    if re.search(r'\bback[-\s]+end\b', phrases):
        terms.update(EXPANSIONS['backend'])
    if re.search(r'\bfull[-\s]+stack\b', phrases):
        terms.update({'fullstack', 'full-stack', 'software'})
    if re.search(r'\bartificial\s+intelligence\b', phrases):
        terms.update(EXPANSIONS['ai'])
    return terms


def rank_jobs(jobs, profile, role, location='', entry_only=False):
    terms = role_terms(role)
    early_search = bool(re.search(r'\b(intern|internship|graduate|junior|entry|fresher)\b', role, re.I))
    core_tokens = [token for token in re.findall(r'[a-z0-9+#-]+', role.lower())
                   if token not in STOP and token not in {'intern', 'internship', 'graduate', 'junior', 'entry', 'fresher', 'level'}]
    core_terms = role_terms(' '.join(core_tokens))
    senior_search = bool(re.search(r'\b(senior|staff|principal)\b', role, re.I))
    scored, seen, content_seen = [], set(), set()
    for job in jobs:
        url = urlsplit(job.url)
        # Some companies distinguish every job with a query parameter (gh_jid).
        # Remove tracking only; stripping the entire query collapses real roles.
        query = sorted((k, v) for k, v in parse_qsl(url.query) if not k.startswith('utm_'))
        identity = urlunsplit((url.scheme, url.netloc, url.path.rstrip('/'), urlencode(query), ''))
        if identity in seen:
            continue
        seen.add(identity)
        fingerprint = (job.company.casefold(), job.title.casefold(), job.location.casefold(),
                       ' '.join(job.description.casefold().split()))
        if fingerprint in content_seen:
            continue
        content_seen.add(fingerprint)
        title_tokens = set(re.findall(r'[a-z0-9+#-]+', job.title.lower()))
        overlap = terms & title_tokens
        core_overlap = core_terms & title_tokens
        entry = bool(re.search(r'\b(intern|internship|graduate|junior|entry.level|new.grad|early.career)\b',
                               f'{job.title} {job.job_type}', re.I))
        if entry and early_search:
            overlap.update(terms & {'intern', 'internship', 'graduate', 'junior', 'entry', 'entry-level', 'fresher', 'new', 'grad'})
        if terms and not overlap:
            continue
        # Two-word role queries must match both role dimensions (including
        # synonyms), preventing "software engineer" from returning unrelated
        # software analyst titles that share only the word software.
        acronym_match = bool(({'swe', 'sde'} & title_tokens) and
                             re.search(r'\bsoftware\b', role, re.I) and
                             re.search(r'\b(developer|engineer|engineering)\b', role, re.I))
        if core_terms and len(core_overlap) < min(2, len(core_tokens)) and not acronym_match:
            continue
        if (entry_only or early_search) and not entry:
            continue
        senior = bool(re.search(r'\b(senior|staff|principal)\b', job.title, re.I))
        if senior_search and not senior:
            continue
        if location and not location_matches(job.location, location):
            continue
        matches = [s for s in profile.skills if contains_skill(job.description, s)]
        job.matched_skills = matches
        job.match_reasons = ([f'Role keywords: {", ".join(sorted(overlap))}'] if overlap else [])
        if matches:
            job.match_reasons.append(f'{len(matches)} of your saved skills appear in this listing')
        if entry:
            job.match_reasons.append('Early-career title')
        if early_search and re.search(r'\b(senior|staff|principal|lead|manager|director)\b', job.title, re.I):
            job.match_reasons.append('Senior title: review experience requirements')
        score = len(overlap) * 5 + len(matches) * 2 + (12 if entry and early_search else 4 if entry else 0)
        if early_search and re.search(r'\b(senior|staff|principal|lead|manager|director)\b', job.title, re.I):
            score -= 14
        scored.append((score, job.title, job))
    scored.sort(key=lambda row: (-row[0], row[1]))
    return [row[2] for row in scored[:10]]


async def discover(settings, profile, request):
    sources = []
    for name, values, adapter in [('greenhouse', settings.greenhouse_boards, greenhouse),
                                   ('lever', settings.lever_boards, lever),
                                   ('ashby', settings.ashby_boards, ashby),
                                   ('workable', settings.workable_boards, workable)]:
        for board in dict.fromkeys(v.strip() for v in values.split(',') if v.strip()):
            if not re.fullmatch(r'[A-Za-z0-9_-]{1,100}', board):
                continue
            sources.append((name, board, adapter))
    async with httpx.AsyncClient(timeout=httpx.Timeout(12, connect=4), follow_redirects=True,
                                 headers={'User-Agent': 'CareerLens/1.0'}) as client:
        async def fetch_cached(name, board, adapter):
            key = (name, board.casefold(), adapter.fetch)
            cached = _BOARD_CACHE.get(key)
            if cached and cached[0] > asyncio.get_running_loop().time():
                return [job.model_copy(deep=True) for job in cached[1]]
            result = await adapter.fetch(client, board)
            _BOARD_CACHE[key] = (asyncio.get_running_loop().time() + BOARD_CACHE_TTL,
                                 [job.model_copy(deep=True) for job in result])
            expired = [item for item, value in _BOARD_CACHE.items()
                       if value[0] <= asyncio.get_running_loop().time()]
            for item in expired:
                _BOARD_CACHE.pop(item, None)
            return result

        results = await asyncio.gather(*(fetch_cached(name, board, adapter)
                                         for name, board, adapter in sources), return_exceptions=True)
    jobs, statuses = [], []
    for (name, board, _), result in zip(sources, results):
        if isinstance(result, Exception):
            status = getattr(getattr(result, 'response', None), 'status_code', None)
            statuses.append({'source': name, 'board': board, 'ok': False, 'count': 0,
                             'message': f'Public board unavailable{f" (HTTP {status})" if status else ""}. Check the board identifier or try again.'})
        else:
            jobs += result
            statuses.append({'source': name, 'board': board, 'ok': True, 'count': len(result), 'message': 'Live public listings fetched.'})
    return {'jobs': rank_jobs(jobs, profile, request.role, request.location, request.entry_only),
            'sources': statuses, 'fetched_count': len(jobs)}
