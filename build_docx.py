# -*- coding: utf-8 -*-
import re
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

SRC = r"C:\Users\Blas_\Documents\Campus Psicoanalisis\Mega_Resumen_Clase_13.md"
OUT = r"C:\Users\Blas_\Documents\Campus Psicoanalisis\Mega_Resumen_Clase_13.docx"

NAVY = RGBColor(0x1F, 0x3A, 0x5F)
BLUE = RGBColor(0x2E, 0x57, 0x86)
GREY = RGBColor(0x44, 0x44, 0x44)
SHADE = "EAF1F8"
QSHADE = "F4F1E8"

doc = Document()
# page setup US Letter, 1" margins
sec = doc.sections[0]
sec.page_width = Inches(8.5); sec.page_height = Inches(11)
for m in ("top_margin","bottom_margin","left_margin","right_margin"):
    setattr(sec, m, Inches(1))

styles = doc.styles
styles["Normal"].font.name = "Calibri"
styles["Normal"].font.size = Pt(10.5)

def set_shading(el, color):
    sh = OxmlElement("w:shd"); sh.set(qn("w:val"),"clear"); sh.set(qn("w:fill"),color)
    el.append(sh)

def para_border(p, edges=("bottom",), color="BBBBBB", sz="6"):
    pPr = p._p.get_or_add_pPr()
    pbdr = OxmlElement("w:pBdr")
    for e in edges:
        b = OxmlElement("w:"+e)
        b.set(qn("w:val"),"single"); b.set(qn("w:sz"),sz)
        b.set(qn("w:space"),"6"); b.set(qn("w:color"),color)
        pbdr.append(b)
    pPr.append(pbdr)

INLINE = re.compile(r'(\*\*.+?\*\*|`[^`]+`|\*[^*]+?\*)')
def add_runs(p, text, base_bold=False, base_italic=False, color=None, size=None):
    # split into bold/italic/code tokens
    parts = INLINE.split(text)
    for seg in parts:
        if not seg:
            continue
        bold=base_bold; ital=base_italic; code=False; t=seg
        if seg.startswith("**") and seg.endswith("**") and len(seg)>=4:
            bold=True; t=seg[2:-2]
        elif seg.startswith("`") and seg.endswith("`") and len(seg)>=2:
            code=True; t=seg[1:-1]
        elif seg.startswith("*") and seg.endswith("*") and len(seg)>=2:
            ital=True; t=seg[1:-1]
        # inner bold inside italic like *...* containing ** - strip leftover **
        t=t.replace("**","")
        r=p.add_run(t)
        r.bold=bold; r.italic=ital
        if code:
            r.font.name="Consolas"; r.font.size=Pt(9)
        if color is not None: r.font.color.rgb=color
        if size is not None: r.font.size=Pt(size)

def heading(text, level):
    p=doc.add_paragraph()
    if level==1:
        p.paragraph_format.space_before=Pt(6); p.paragraph_format.space_after=Pt(10)
        add_runs(p, text, base_bold=True, color=NAVY, size=17)
        para_border(p, ("bottom",), color="2E5786", sz="12")
    elif level==2:
        p.paragraph_format.space_before=Pt(12); p.paragraph_format.space_after=Pt(4)
        add_runs(p, text, base_bold=True, color=BLUE, size=13.5)
    elif level==3:
        p.paragraph_format.space_before=Pt(9); p.paragraph_format.space_after=Pt(3)
        add_runs(p, text, base_bold=True, color=GREY, size=11.5)
    else:
        p.paragraph_format.space_before=Pt(6); p.paragraph_format.space_after=Pt(2)
        add_runs(p, text, base_bold=True, size=10.5)
    return p

def add_list_item(text, level, ordered, number=None):
    p=doc.add_paragraph()
    p.paragraph_format.left_indent=Inches(0.25+0.25*level)
    p.paragraph_format.space_after=Pt(2)
    bullet = ("%d. "%number) if ordered else ("•  " if level==0 else "–  ")
    r=p.add_run(bullet); r.bold=ordered
    add_runs(p, text)
    return p

def add_quote(lines):
    # lines: list of raw quote text (already stripped of '> ')
    blocks=[]; cur=[]
    for ln in lines:
        if ln.strip()=="":
            if cur: blocks.append(cur); cur=[]
        else:
            cur.append(ln)
    if cur: blocks.append(cur)
    for blk in blocks:
        text=" ".join(blk)
        p=doc.add_paragraph()
        p.paragraph_format.left_indent=Inches(0.2)
        p.paragraph_format.right_indent=Inches(0.1)
        p.paragraph_format.space_before=Pt(4); p.paragraph_format.space_after=Pt(4)
        add_runs(p, text, size=10)
        para_border(p, ("left",), color="C9A227", sz="18")
        set_shading(p._p.get_or_add_pPr(), QSHADE)

def add_code(lines, lang):
    if lang=="mermaid":
        # extract node labels in order
        seq=[]
        for ln in lines:
            for m in re.findall(r'\["([^"]+)"\]', ln):
                lab=m.replace("<br/>"," — ").replace("<br>"," — ")
                if lab not in seq: seq.append(lab)
        p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(4)
        r=p.add_run("Recorrido: "); r.bold=True; r.font.color.rgb=BLUE
        for i,lab in enumerate(seq):
            r=p.add_run(lab); r.font.size=Pt(9.5)
            if i<len(seq)-1:
                a=p.add_run("  →  "); a.bold=True; a.font.color.rgb=RGBColor(0xC9,0xA2,0x27)
        return
    # ascii art -> monospace block, preserve lines
    for ln in lines:
        p=doc.add_paragraph()
        p.paragraph_format.space_after=Pt(0); p.paragraph_format.space_before=Pt(0)
        r=p.add_run(ln if ln else " ")
        r.font.name="Consolas"; r.font.size=Pt(7.5)

def parse_table(tbl_lines):
    rows=[]
    for ln in tbl_lines:
        cells=[c.strip() for c in ln.strip().strip("|").split("|")]
        rows.append(cells)
    # drop separator row (index 1)
    header=rows[0]; body=[r for i,r in enumerate(rows) if i>=2]
    ncol=len(header)
    t=doc.add_table(rows=1+len(body), cols=ncol)
    t.alignment=WD_TABLE_ALIGNMENT.CENTER
    t.style="Table Grid"
    # header
    for j,c in enumerate(header):
        cell=t.cell(0,j)
        cell.paragraphs[0].text=""
        add_runs(cell.paragraphs[0], c if c else " ", base_bold=True, color=RGBColor(0xFF,0xFF,0xFF), size=10)
        set_shading(cell._tc.get_or_add_tcPr(), "2E5786")
    for i,row in enumerate(body):
        for j in range(ncol):
            cell=t.cell(i+1,j)
            cell.paragraphs[0].text=""
            txt=row[j] if j<len(row) else ""
            add_runs(cell.paragraphs[0], txt, size=9.5)
            if i%2==0:
                set_shading(cell._tc.get_or_add_tcPr(), SHADE)
    doc.add_paragraph().paragraph_format.space_after=Pt(2)

# ---- parse markdown ----
with open(SRC, encoding="utf-8") as f:
    lines=f.readlines()

i=0; first_h1=True; ordered_counter=0
n=len(lines)
while i<n:
    raw=lines[i].rstrip("\n")
    s=raw.strip()
    # code fence
    if s.startswith("```"):
        lang=s[3:].strip()
        block=[]; i+=1
        while i<n and not lines[i].strip().startswith("```"):
            block.append(lines[i].rstrip("\n")); i+=1
        i+=1
        add_code(block, lang)
        continue
    # table
    if s.startswith("|") and i+1<n and set(lines[i+1].strip())<=set("|-: "):
        tbl=[]
        while i<n and lines[i].strip().startswith("|"):
            tbl.append(lines[i].rstrip("\n")); i+=1
        parse_table(tbl)
        continue
    # blockquote
    if s.startswith(">"):
        q=[]
        while i<n and lines[i].strip().startswith(">"):
            q.append(re.sub(r'^\s*>\s?','',lines[i].rstrip("\n")))
            i+=1
        add_quote(q)
        continue
    # headings
    m=re.match(r'^(#{1,6})\s+(.*)$', s)
    if m:
        lvl=len(m.group(1)); txt=m.group(2)
        if lvl==1:
            if first_h1:
                first_h1=False
                # title page
                tp=doc.add_paragraph(); tp.alignment=WD_ALIGN_PARAGRAPH.CENTER
                tp.paragraph_format.space_before=Pt(80)
                add_runs(tp, txt, base_bold=True, color=NAVY, size=26)
            else:
                doc.add_page_break()
                heading(txt,1)
        else:
            heading(txt,lvl)
        ordered_counter=0
        i+=1; continue
    # horizontal rule
    if s=="---":
        i+=1; continue
    # list items
    mnum=re.match(r'^(\s*)(\d+)\.\s+(.*)$', raw)
    mbul=re.match(r'^(\s*)[\*\-]\s+(.*)$', raw)
    if mnum:
        indent=len(mnum.group(1)); lvl=min(indent//2,2)
        ordered_counter=int(mnum.group(2))
        add_list_item(mnum.group(3), lvl, True, ordered_counter)
        i+=1; continue
    if mbul:
        indent=len(mbul.group(1)); lvl=min(indent//2,2)
        add_list_item(mbul.group(2), lvl, False)
        i+=1; continue
    # blank
    if s=="":
        i+=1; continue
    # subtitle (## already handled). Plain paragraph
    p=doc.add_paragraph(); p.paragraph_format.space_after=Pt(4)
    # subtitle line right after title (italic ##)? handled as heading. plain:
    add_runs(p, s)
    i+=1

doc.save(OUT)
print("SAVED", OUT)
