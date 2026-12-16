from app.models import Job
from app.sources.greenhouse import plain


async def fetch(client, board):
    response = await client.get(f'https://apply.workable.com/api/v1/widget/accounts/{board}',
                                params={'details': 'true'})
    response.raise_for_status()
    data = response.json()
    company = data.get('name') or board.replace('-', ' ').title()
    jobs = []
    for item in data.get('jobs', []):
        shortcode = item.get('shortcode') or item.get('id')
        url = item.get('url') or item.get('shortlink')
        if not shortcode or not url or not str(url).startswith('https://'):
            continue
        parts = []
        for key in ('description', 'requirements', 'benefits'):
            value = item.get(key)
            if value:
                parts.append(plain(value) if '<' in str(value) else str(value).strip())
        cities = [item.get('city'), item.get('state'), item.get('country')]
        location = ', '.join(dict.fromkeys(x.strip() for x in cities if x and x.strip())) or 'Not specified'
        if not location or location == 'Not specified':
            places = [', '.join(x for x in (loc.get('city'), loc.get('region'), loc.get('country')) if x)
                      for loc in item.get('locations') or []]
            places = [p for p in places if p]
            if places:
                location = ' · '.join(dict.fromkeys(places))
        if item.get('telecommuting'):
            location = ('Remote · ' + location) if location != 'Not specified' else 'Remote'
        jobs.append(Job(id=f'workable:{board}:{shortcode}', source='workable', board=board,
                        title=item.get('title', '').strip() or 'Role', company=company,
                        location=location, job_type=item.get('employment_type', '') or '',
                        description='\n'.join(parts), url=url))
    return jobs
