from fastapi.testclient import TestClient

from app.config import Settings
from app.main import create_app
from app.models import Job
from test_workflow import FakeAI, sample_pdf
from test_focused_fixes import confirm


def sample_job(job_id='greenhouse:stripe:101', title='Software Engineer Intern', company='Stripe'):
    return {
        'id': job_id,
        'source': 'greenhouse',
        'board': 'stripe',
        'title': title,
        'company': company,
        'location': 'San Francisco',
        'job_type': 'Full-time',
        'description': 'Python and SQL required.',
        'url': 'https://stripe.com/jobs/listing/101',
        'matched_skills': ['Python', 'SQL'],
        'match_reasons': ['Role keywords: software', '2 of your saved skills appear in this listing'],
    }


def test_saved_jobs_crud_persistence_and_analyse_fallback(profile, tmp_path):
    fake = FakeAI(profile)
    settings = Settings(_env_file=None, data_dir=tmp_path, gemini_api_key='')
    app = create_app(settings, ai=fake)

    with TestClient(app) as client:
        assert client.get('/api/saved-jobs').json() == []
        assert client.get('/api/state').json()['saved_jobs'] == []

        # Invalid URL rejected
        bad = sample_job()
        bad['url'] = 'http://insecure.example/job'
        assert client.post('/api/saved-jobs', json=bad).status_code == 422

        # Create saved job
        first = sample_job('greenhouse:stripe:101', 'Backend Intern', 'Stripe')
        res = client.post('/api/saved-jobs', json=first)
        assert res.status_code == 200, res.text
        created = res.json()
        assert created['id'] == first['id']
        assert created['saved_at']

        # Re-saving preserves original created_at
        res_again = client.post('/api/saved-jobs', json=first)
        assert res_again.status_code == 200
        assert res_again.json()['saved_at'] == created['saved_at']

        # Second saved job
        second = sample_job('lever:spotify:202', 'Platform Intern', 'Spotify')
        second['source'] = 'lever'
        second['board'] = 'spotify'
        res2 = client.post('/api/saved-jobs', json=second)
        assert res2.status_code == 200

        listed = client.get('/api/saved-jobs').json()
        assert [j['id'] for j in listed] == [second['id'], first['id']]
        assert [j['id'] for j in client.get('/api/state').json()['saved_jobs']] == [second['id'], first['id']]

        # Delete first saved job
        del_res = client.delete(f'/api/saved-jobs/{first["id"]}')
        assert del_res.status_code == 200
        assert del_res.json()['deleted'] is True
        assert client.delete(f'/api/saved-jobs/{first["id"]}').status_code == 404
        assert [j['id'] for j in client.get('/api/saved-jobs').json()] == [second['id']]

        # Analysing a saved job works even when jobs table does not contain it
        client.post('/api/resume', files={'file': ('resume.pdf', sample_pdf(), 'application/pdf')}, data={'preferred_role': 'Intern'})
        confirm(client)
        assert app.state.store.job(second['id']) is None
        analyse_res = client.post(f'/api/jobs/{second["id"]}/analyse')
        assert analyse_res.status_code == 200, analyse_res.text
        assert analyse_res.json()['job']['id'] == second['id']

    # Survives restart without breaking existing candidate/assessments
    with TestClient(create_app(settings, ai=fake)) as reopened:
        state = reopened.get('/api/state').json()
        assert [j['id'] for j in state['saved_jobs']] == [second['id']]
        assert state['candidate'] is not None
        assert len(state['history']) == 1
