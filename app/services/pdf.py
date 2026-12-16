from io import BytesIO
from pathlib import Path
import re
from xml.sax.saxutils import escape

from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, HRFlowable, KeepTogether

from app.models import SECTION_ORDER
from app.services.content import clean_profile, grouped_entries


class PDFError(ValueError):
    pass


def read_pdf(data, max_pages=15):
    if not data.startswith(b'%PDF-'):
        raise PDFError('The uploaded file is not a PDF.')
    try:
        reader = PdfReader(BytesIO(data), strict=False)
        if reader.is_encrypted:
            raise PDFError('Password-protected PDFs are not supported. Upload an unlocked copy.')
        if not len(reader.pages) or (max_pages and len(reader.pages) > max_pages):
            raise PDFError('Upload a resume with 1 to 15 pages.')
        text = '\n'.join(p.extract_text() or '' for p in reader.pages)
        return text, {'pages': len(reader.pages)}
    except PDFError:
        raise
    except Exception as exc:
        raise PDFError('This PDF could not be read. Export a new PDF and try again.') from exc


def register_fonts():
    # Bundle fonts so every machine produces the same PDF, including Greek and
    # Cyrillic characters that were missing from ReportLab's Vera font.
    fonts = Path(__file__).resolve().parent.parent / 'assets' / 'fonts'
    if 'ResumeSans' not in pdfmetrics.getRegisteredFontNames():
        pdfmetrics.registerFont(TTFont('ResumeSans', str(fonts / 'DejaVuSans.ttf')))
        pdfmetrics.registerFont(TTFont('ResumeSans-Bold', str(fonts / 'DejaVuSans-Bold.ttf')))


def create_pdf(profile, path, section_order=None):
    profile = clean_profile(profile)
    register_fonts()
    ink, muted, accent = colors.HexColor('#0B1519'), colors.HexColor('#5F5E5B'), colors.HexColor('#9C2556')
    rule_color = colors.HexColor('#DDDAD4')
    body = ParagraphStyle('body', fontName='ResumeSans', fontSize=9.8, leading=14.2, textColor=ink,
                          spaceAfter=5, splitLongWords=True)
    heading = ParagraphStyle('heading', fontName='ResumeSans-Bold', fontSize=9.5, leading=13,
                             textColor=accent, spaceBefore=11, spaceAfter=3, keepWithNext=True)
    name = ParagraphStyle('name', parent=body, fontName='ResumeSans-Bold', fontSize=20, leading=25,
                          alignment=TA_CENTER, spaceAfter=3)
    contact = ParagraphStyle('contact', parent=body, fontSize=8.8, leading=12.5, textColor=muted,
                             alignment=TA_CENTER, spaceAfter=2)
    entry_heading = ParagraphStyle('entry', parent=body, fontName='ResumeSans-Bold', fontSize=10, leading=14,
                                   spaceBefore=5, spaceAfter=2.5, keepWithNext=True)
    bullet = ParagraphStyle('bullet', parent=body, leftIndent=11, bulletIndent=2,
                            bulletFontName='ResumeSans', bulletFontSize=8.8, spaceAfter=3.5)
    doc = SimpleDocTemplate(str(path), pagesize=A4, rightMargin=42, leftMargin=42, topMargin=36,
                            bottomMargin=38, title=f'{profile.name or "Candidate"} - Resume', author=profile.name)
    safe = lambda text: escape(text).replace('\n', '<br/>')
    add_section = lambda label: [Paragraph(label, heading),
                                 HRFlowable(width='100%', thickness=0.5, color=rule_color, spaceAfter=5)]
    flow = []
    if profile.name:
        flow.append(Paragraph(safe(profile.name), name))
    contacts = [v for v in [profile.email, profile.phone, profile.location] if v] + list(profile.links)
    if contacts:
        flow.append(Paragraph(safe('  ·  '.join(contacts)), contact))
    flow += [Spacer(1, 6), HRFlowable(width='100%', thickness=0.75, color=ink, spaceAfter=4)]
    order = list(dict.fromkeys((section_order or SECTION_ORDER) + SECTION_ORDER))
    # Skills stay factual; no keyword stuffing from the job description.
    if profile.skills:
        flow += [*add_section('SKILLS'), Paragraph(safe('  ·  '.join(profile.skills)), body)]
    for section in order:
        facts = [f for f in profile.facts if f.section == section]
        if facts:
            flow.extend(add_section(section.upper()))
            for entry in grouped_entries(facts):
                if entry['heading']:
                    flow.append(Paragraph(safe(entry['heading']), entry_heading))
                for text in entry['items']:
                    paragraph = Paragraph(safe(text), bullet if entry['heading'] else body,
                                          bulletText='•' if entry['heading'] else None)
                    flow.append(KeepTogether([paragraph]) if entry['heading'] else paragraph)

    def footer(canvas, document):
        canvas.setFont('ResumeSans', 7)
        canvas.setFillColor(muted)
        canvas.drawRightString(A4[0] - 47, 24, f'Page {document.page}')

    doc.build(flow, onFirstPage=footer, onLaterPages=footer)
    text, meta = read_pdf(Path(path).read_bytes(), max_pages=None)
    # Generated page furniture must not interrupt a fact that spans a page break.
    text = re.sub(r'^Page \d+\s*$', '', text, flags=re.MULTILINE)
    return text, meta
