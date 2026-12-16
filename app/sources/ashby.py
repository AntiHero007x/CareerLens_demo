from app.models import Job
from app.sources.greenhouse import plain


async def fetch(client, board):
    response = await client.get(f'https://api.ashbyhq.com/posting-api/job-board/{board}',
                                params={'includeCompensation': 'false'})
    response.raise_for_status()
    jobs = []
    for item in response.json().get('jobs', []):
        if item.get('isListed') is False:
            continue
        location = item.get('location') or 'Not specified'
        extra = [x.get('location', '') for x in item.get('secondaryLocations') or [] if x.get('location')]
        if extra:
            location += ' · ' + ', '.join(dict.fromkeys(extra))
        url = item.get('jobUrl') or item.get('applyUrl')
        if not url or not str(url).startswith('https://'):
            continue
        chunks = [plain(item.get('descriptionHtml', '')) or item.get('descriptionPlain', '')]
        jobs.append(Job(id=f'ashby:{board}:{item["id"]}', source='ashby', board=board,
                        title=item.get('title', '').strip() or 'Role',
                        company=board.replace('-', ' ').title(),
                        location=location,
                        job_type=item.get('employmentType', '') or '',
                        description='\n'.join(c for c in chunks if c), url=url))
    return jobs
