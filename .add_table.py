# -*- coding: utf-8 -*-
"""Add Table 2 — анализ эмоционального дизайна нашей страницы Inner Compass."""
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

SRC = r'C:/Users/fami/Documents/ПР6_заполненная.docx'
DST = r'C:/Users/fami/Documents/ПР6_заполненная.docx'

doc = Document(SRC)

BODY_STYLE = 'ЛР Маркированный список'
INDENT = Cm(1.25)


def set_run_font(run, bold=False):
    run.font.name = 'Times New Roman'
    run.font.size = Pt(14)
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.find(qn('w:rFonts'))
    if rfonts is None:
        rfonts = OxmlElement('w:rFonts')
        rpr.insert(0, rfonts)
    rfonts.set(qn('w:ascii'), 'Times New Roman')
    rfonts.set(qn('w:hAnsi'), 'Times New Roman')
    rfonts.set(qn('w:cs'), 'Times New Roman')
    if bold:
        run.bold = True


def insert_paragraph_before(ref_para, text='', bold=False, alignment=None,
                            first_line_indent=None):
    new_p = ref_para.insert_paragraph_before(text, style=BODY_STYLE)
    if alignment is not None:
        new_p.paragraph_format.alignment = alignment
    if first_line_indent is not None:
        new_p.paragraph_format.first_line_indent = first_line_indent
    if new_p.runs:
        set_run_font(new_p.runs[0], bold=bold)
    return new_p


def insert_table_before(ref_para, headers, rows):
    tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
    tbl.style = 'Table Grid'
    tbl.autofit = True
    for j, h in enumerate(headers):
        cell = tbl.rows[0].cells[j]
        cell.text = ''
        para = cell.paragraphs[0]
        run = para.add_run(h)
        run.bold = True
        run.font.name = 'Times New Roman'
        run.font.size = Pt(12)
        para.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for i, row in enumerate(rows, start=1):
        for j, val in enumerate(row):
            cell = tbl.rows[i].cells[j]
            cell.text = ''
            para = cell.paragraphs[0]
            run = para.add_run(val)
            run.font.name = 'Times New Roman'
            run.font.size = Pt(12)
    ref_para._p.addprevious(tbl._tbl)
    return tbl


# Anchor: "3 Программная реализация" heading
anchor = None
for p in doc.paragraphs:
    if p.text.strip().startswith('3 Программная реализация'):
        anchor = p
        break
assert anchor is not None, '3 Программная реализация not found'

# Intro paragraph
insert_paragraph_before(
    anchor,
    'Итоговый анализ эмоционального дизайна спроектированного лендинга '
    'Inner Compass по трём уровням представлен в таблице 2.',
    first_line_indent=INDENT,
)

# Caption
insert_paragraph_before(
    anchor,
    'Таблица 2 — Анализ эмоционального дизайна лендинга Inner Compass',
    alignment=WD_ALIGN_PARAGRAPH.LEFT,
    first_line_indent=Cm(0),
)

# Table
insert_table_before(
    anchor,
    headers=[
        'Уровень',
        'Элемент интерфейса',
        'Какую эмоцию вызывает',
        'Техническая реализация (предположительно)',
    ],
    rows=[
        [
            'Висцеральный',
            'Глубокий тёмный фон #08080d, три плавающих голографических '
            'blob-градиента (розовый, лавандовый, циан, мята), точечная '
            'сетка, X-метки в углах, постерная типографика '
            'Space Grotesk + Inter + JetBrains Mono, четырёхцветный '
            'знак-конус бренда',
            'Любопытство, ощущение «современного» и эстетически '
            'привлекательного пространства, спокойствие за счёт мягких '
            'переливов, доверие к качеству продукта',
            'CSS radial-gradient + filter: blur для blob-фигур, '
            'background-image radial dot grid, conic-gradient для знака '
            'бренда, подключение Google Fonts, CSS-переменные --holo-1…5 '
            'и единый градиент var(--holo)',
        ],
        [
            'Поведенческий',
            'SVG-колесо навигации из четырёх секторов с реакцией на hover '
            '(подъём + holo-glow + затемнение остальных), плавная смена '
            'активной карточки типологии (анимация fadeUp), «дышащие» '
            'заголовки с анимацией holoShift, «умная» кнопка SmartCTA с '
            'четырьмя состояниями и пульсирующим орбом',
            'Уверенность в управлении, ощущение отзывчивости системы, '
            'удовольствие от взаимодействия, отсутствие тревоги при '
            'ожидании, лёгкое чувство игры и открытия',
            'React useState для активного сектора и состояний кнопки, '
            'SVG <path> и <linearGradient> для четвертей колеса, CSS '
            'transition cubic-bezier(.2,.8,.2,1), keyframes holoShift '
            'и pulse, SVG-фильтр feGaussianBlur для glow',
        ],
        [
            'Рефлексивный',
            'Манифест «Four mirrors. One you.», цитата «Узнать себя — не '
            'значит наклеить ярлык», истории реальных пользователей в '
            'секции // 04 — VOICES, копирайт SmartCTA «Готовим ваше '
            'зеркало… Дышите ровно», подпись «сделано с уважением '
            'к человеку»',
            'Ощущение принятия и заботы, доверие к продукту, чувство, '
            'что сайт обращается к человеку лично, а не к «пользователю», '
            'гармония с собственным внутренним миром, желание вернуться',
            'Тщательная редактура копирайта по сценарию «гармония, доверие, '
            'забота», смена текста кнопки в зависимости от состояния '
            '(STATES в SmartCTA.jsx), цитаты-блокquote с тёмной плашкой '
            'и holo-номером, mono-метки секций для атмосферы постера',
        ],
    ],
)

doc.save(DST)
print('OK — Table 2 added to', DST)
