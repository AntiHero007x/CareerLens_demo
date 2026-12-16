"""Small shared helpers for existing resume facts; no fuzzy content deletion."""
import re
import unicodedata


def key(text):
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', text).casefold()).strip(' \t\n.;')


def lines(text):
    result, seen = [], set()
    for line in text.splitlines():
        line = re.sub(r'^\s*[-•*]\s+', '', line).strip()
        if not line:
            continue
        # Remove exact repeated sentences, not similar claims or technology names.
        sentences, sentence_keys = [], set()
        for sentence in re.split(r'(?<=[.!?])\s+(?=[A-Z])', line):
            identity = key(sentence)
            if identity in sentence_keys:
                continue
            sentence_keys.add(identity)
            sentences.append(sentence)
        line = ' '.join(sentences)
        identity = key(line)
        if identity not in seen:
            result.append(line)
            seen.add(identity)
    return result


def split_entry(fact):
    parts = lines(fact.text)
    if fact.section not in ('projects', 'experience', 'education') or not parts:
        return '', parts
    action = r'^(?:built|developed|created|implemented|used|designed|integrated|tested|wrote|worked|collaborated|contributed|maintained|engineered|architected|trained|added)\b'
    if len(parts) > 1 and not re.match(action, parts[0], re.I):
        return parts[0].rstrip(':'), parts[1:]
    if ': ' in parts[0] and fact.section != 'education':
        heading, body = parts[0].split(': ', 1)
        if not re.match(action, heading, re.I):
            return heading, [body, *parts[1:]]
    return '', parts


def grouped_entries(facts):
    entries, headings = [], {}
    for fact in facts:
        heading, body = split_entry(fact)
        identity = key(heading)
        entry = headings.get(identity) if heading else None
        if entry is None:
            entry = {'heading': heading, 'items': [], 'ids': [], 'seen': set()}
            entries.append(entry)
            if heading:
                headings[identity] = entry
        entry['ids'].append(fact.id)
        for text in body:
            identity = key(text)
            if identity not in entry['seen']:
                entry['items'].append(text)
                entry['seen'].add(identity)
    return entries


def clean_profile(profile):
    """Normalize new/current profiles only. Historical snapshots are untouched."""
    skills, skill_keys = [], set()
    from app.services.scoring import canonical as skill_canonical
    for skill in profile.skills:
        if skill.strip() and skill_canonical(skill) not in skill_keys:
            skills.append(skill.strip())
            skill_keys.add(skill_canonical(skill))
    # Some resumes list technologies only inside project or work bullets rather
    # than in a dedicated Skills section. Surface those explicitly named tools
    # without inferring anything from a role or project heading.
    skill_catalog = (
        'Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'C#', 'Golang', 'Rust', 'Ruby',
        'Swift', 'Kotlin', 'PHP', 'Scala', 'R', 'Dart', 'Bash', 'PowerShell', 'SQL', 'HTML', 'CSS', 'React', 'Angular', 'Vue', 'Next.js',
        'Node.js', 'Express', 'Django', 'Flask', 'FastAPI', 'Spring Boot', '.NET', 'Rails',
        'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'SQLite', 'Kafka', 'Elasticsearch',
        'Snowflake', 'Databricks', 'Apache Spark', 'Airflow', 'dbt', 'BigQuery', 'Redshift',
        'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'Linux', 'Git',
        'GitHub', 'GitLab', 'REST API', 'GraphQL', 'CI/CD', 'Jenkins', 'GitHub Actions',
        'Pandas', 'NumPy', 'scikit-learn', 'TensorFlow', 'PyTorch', 'Machine Learning',
        'Natural Language Processing', 'Computer Vision', 'Tableau', 'Power BI', 'Looker', 'Excel',
        'Matplotlib', 'Seaborn', 'Jupyter', 'Selenium', 'Cypress', 'Playwright', 'pytest',
        'JUnit', 'Figma', 'Jira', 'Postman', 'OpenAPI', 'Agile', 'Scrum', 'A/B testing',
        'User research', 'Wireframing', 'Product analytics', 'LangChain', 'Google Gemini', 'OpenAI API',
    )
    from app.services.scoring import contains_skill
    evidence = []
    for fact in profile.facts:
        heading, body = split_entry(fact)
        evidence.extend(body if heading else body)
    for skill in skill_catalog:
        canonical = skill_canonical(skill)
        if canonical not in skill_keys and any(contains_skill(line, skill) for line in evidence):
            skills.append(skill)
            skill_keys.add(canonical)
    facts, seen = [], set()
    # Keep section order and each first source ID while grouping repeated headings.
    for section in dict.fromkeys(f.section for f in profile.facts):
        section_facts = [f for f in profile.facts if f.section == section]
        by_id = {f.id: f for f in section_facts}
        for entry in grouped_entries(section_facts):
            text = '\n'.join(([entry['heading']] if entry['heading'] else []) + entry['items'])
            identity = key(text)
            if not text or identity in seen:
                continue
            seen.add(identity)
            facts.append(by_id[entry['ids'][0]].model_copy(update={'text': text}))
    return profile.model_copy(update={'skills': skills, 'facts': facts}, deep=True)
