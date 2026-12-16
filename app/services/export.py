from io import BytesIO
from xml.sax.saxutils import escape
from zipfile import ZIP_DEFLATED, ZipFile

from app.models import SECTION_ORDER
from app.services.content import grouped_entries

SECTION_TITLES = {'summary': 'Summary', 'education': 'Education', 'experience': 'Experience',
                  'projects': 'Projects', 'certifications': 'Certifications',
                  'achievements': 'Achievements'}


def _ordered_sections(profile, section_order=None):
    order = list(dict.fromkeys((section_order or SECTION_ORDER) + SECTION_ORDER))
    for section in order:
        facts = [f for f in profile.facts if f.section == section]
        if facts:
            yield section, facts


def resume_text(profile, section_order=None):
    lines = []
    if profile.name:
        lines += [profile.name, '']
    contact = [v for v in (profile.email, profile.phone, profile.location) if v]
    if contact:
        lines.append(' | '.join(contact))
    lines += list(profile.links)
    if contact or profile.links:
        lines.append('')
    if profile.skills:
        lines += ['SKILLS', ' | '.join(profile.skills), '']
    for section, facts in _ordered_sections(profile, section_order):
        lines.append(SECTION_TITLES.get(section, section).upper())
        for entry in grouped_entries(facts):
            if entry['heading']:
                lines.append(entry['heading'])
                lines += [f'- {item}' for item in entry['items']]
            else:
                lines += entry['items']
        lines.append('')
    return '\n'.join(lines).rstrip() + '\n'


def _paragraph(text, bold=False, size=None, center=False):
    props = ''
    if center:
        props += '<w:jc w:val="center"/>'
    if size:
        props += f'<w:spacing w:before="120" w:after="60"/>'
    run_props = ('<w:rPr>' + ('<w:b/>' if bold else '') +
                 (f'<w:sz w:val="{size}"/>' if size else '') + '</w:rPr>')
    return (f'<w:p><w:pPr>{props}</w:pPr><w:r>{run_props}'
            f'<w:t xml:space="preserve">{escape(text)}</w:t></w:r></w:p>')


def resume_docx(profile, section_order=None):
    body = []
    if profile.name:
        body.append(_paragraph(profile.name, bold=True, size=40, center=True))
    contact = [v for v in (profile.email, profile.phone, profile.location) if v]
    if contact:
        body.append(_paragraph(' | '.join(contact), size=18, center=True))
    for link in profile.links:
        body.append(_paragraph(link, size=18, center=True))
    if profile.skills:
        body.append(_paragraph('SKILLS', bold=True, size=21))
        body.append(_paragraph(' | '.join(profile.skills)))
    for section, facts in _ordered_sections(profile, section_order):
        body.append(_paragraph(SECTION_TITLES.get(section, section).upper(), bold=True, size=21))
        for entry in grouped_entries(facts):
            if entry['heading']:
                body.append(_paragraph(entry['heading'], bold=True))
                for item in entry['items']:
                    body.append(_paragraph('• ' + item))
            else:
                for item in entry['items']:
                    body.append(_paragraph(item))
    document = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                '<w:body>' + ''.join(body) + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
                '<w:pgMar w:top="1134" w:right="1334" w:bottom="1134" w:left="1334"/></w:sectPr>'
                '</w:body></w:document>')
    content_types = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                     '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                     '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
                     '<Default Extension="xml" ContentType="application/xml"/>'
                     '<Override PartName="/word/document.xml" '
                     'ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
                     '</Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" '
            'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" '
            'Target="word/document.xml"/></Relationships>')
    buffer = BytesIO()
    with ZipFile(buffer, 'w', ZIP_DEFLATED) as archive:
        archive.writestr('[Content_Types].xml', content_types)
        archive.writestr('_rels/.rels', rels)
        archive.writestr('word/document.xml', document)
    return buffer.getvalue()
