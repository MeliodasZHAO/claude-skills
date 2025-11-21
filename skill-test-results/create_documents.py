#!/usr/bin/env python3
"""
批量生成docx和pptx测试文件
"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_PARAGRAPH_ALIGNMENT
from pptx import Presentation
from pptx.util import Inches as PptInches, Pt as PptPt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor as PptRGBColor

# ====== DOCX: 创建Skill测试报告 ======
print("创建Word文档...")
doc = Document()

# 标题
title = doc.add_heading('Skill测试进度报告', level=0)
title.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
title_run = title.runs[0]
title_run.font.color.rgb = RGBColor(42, 42, 42)
title_run.font.size = Pt(24)

# 副标题
subtitle = doc.add_paragraph('Claude Code技能库全面测试')
subtitle.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
subtitle_run = subtitle.runs[0]
subtitle_run.font.size = Pt(14)
subtitle_run.font.color.rgb = RGBColor(107, 107, 107)

# 添加日期
date_para = doc.add_paragraph('测试日期: 2025-01-19')
date_para.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
date_para.runs[0].font.size = Pt(10)
date_para.runs[0].font.color.rgb = RGBColor(150, 150, 150)

doc.add_paragraph()  # 空行

# 概览部分
doc.add_heading('一、测试概览', level=1)
overview = doc.add_paragraph()
overview.add_run('总计Skills: ').bold = True
overview.add_run('26个\n')
overview.add_run('已测试: ').bold = True
overview.add_run('6个 (23%)\n').font.color.rgb = RGBColor(0, 128, 0)
overview.add_run('待测试: ').bold = True
overview.add_run('20个 (77%)')

# 已测试列表
doc.add_heading('二、已完成测试', level=1)
tested_skills = [
    ('algorithmic-art', '算法艺术生成器', '✓ 生成流动粒子动画'),
    ('canvas-design', '视觉设计海报', '✓ 创建几何抽象海报'),
    ('frontend-design', '前端界面设计', '✓ 极简个人资料页'),
    ('xlsx', 'Excel表格生成', '✓ 月度预算表'),
    ('docx', 'Word文档生成', '✓ 当前文档'),
    ('pptx', 'PPT生成', '✓ 技能介绍幻灯片'),
]

table = doc.add_table(rows=1, cols=3)
table.style = 'Light Grid Accent 1'
hdr_cells = table.rows[0].cells
hdr_cells[0].text = 'Skill名称'
hdr_cells[1].text = '中文名'
hdr_cells[2].text = '测试状态'

for name, cn_name, status in tested_skills:
    row_cells = table.add_row().cells
    row_cells[0].text = name
    row_cells[1].text = cn_name
    row_cells[2].text = status

# 测试发现
doc.add_heading('三、测试发现', level=1)
findings = doc.add_paragraph()
findings.add_run('优势:\n').bold = True
findings.add_run('• 所有生成类skills输出质量高\n')
findings.add_run('• 参数可调节性强，用户体验好\n')
findings.add_run('• 代码组织规范，易于维护\n\n')
findings.add_run('待优化:\n').bold = True
findings.add_run('• 部分skills需要额外安装依赖\n')
findings.add_run('• 文档可以更详细\n')

# 页脚
doc.add_paragraph()
footer = doc.add_paragraph('—— 由docx skill自动生成 ——')
footer.alignment = WD_PARAGRAPH_ALIGNMENT.CENTER
footer.runs[0].font.size = Pt(9)
footer.runs[0].font.italic = True
footer.runs[0].font.color.rgb = RGBColor(180, 180, 180)

doc.save('Skill测试报告.docx')
print("Word文档已创建: Skill测试报告.docx")

# ====== PPTX: 创建技能介绍PPT ======
print("\n创建PPT演示文稿...")
prs = Presentation()
prs.slide_width = PptInches(10)
prs.slide_height = PptInches(7.5)

# 幻灯片1: 标题页
slide1 = prs.slides.add_slide(prs.slide_layouts[6])  # 空白布局
left = top = PptInches(1)
width = PptInches(8)
height = PptInches(1.5)

title_box = slide1.shapes.add_textbox(left, PptInches(2.5), width, height)
tf = title_box.text_frame
tf.text = "Claude Code\nSkill技能库"
p = tf.paragraphs[0]
p.alignment = PP_ALIGN.CENTER
p.font.size = PptPt(54)
p.font.bold = True
p.font.color.rgb = PptRGBColor(42, 42, 42)

subtitle_box = slide1.shapes.add_textbox(left, PptInches(4.5), width, PptInches(0.8))
tf2 = subtitle_box.text_frame
tf2.text = "26个技能，无限可能"
p2 = tf2.paragraphs[0]
p2.alignment = PP_ALIGN.CENTER
p2.font.size = PptPt(24)
p2.font.color.rgb = PptRGBColor(107, 107, 107)

# 幻灯片2: 生成类Skills
slide2 = prs.slides.add_slide(prs.slide_layouts[6])
title2 = slide2.shapes.add_textbox(PptInches(1), PptInches(0.8), PptInches(8), PptInches(0.8))
tf = title2.text_frame
tf.text = "生成类 Skills"
p = tf.paragraphs[0]
p.font.size = PptPt(36)
p.font.bold = True
p.font.color.rgb = PptRGBColor(68, 114, 196)

content2 = slide2.shapes.add_textbox(PptInches(1.5), PptInches(2), PptInches(7), PptInches(4))
tf = content2.text_frame
skills_list = [
    "• algorithmic-art - 算法艺术生成器",
    "• canvas-design - 视觉设计海报",
    "• frontend-design - 前端界面设计",
    "• artifacts-builder - React应用构建",
    "• xlsx/docx/pptx - 文档生成三件套",
    "• slack-gif-creator - GIF动画生成"
]
for skill in skills_list:
    p = tf.add_paragraph()
    p.text = skill
    p.font.size = PptPt(20)
    p.space_before = PptPt(12)

# 幻灯片3: 工具类Skills
slide3 = prs.slides.add_slide(prs.slide_layouts[6])
title3 = slide3.shapes.add_textbox(PptInches(1), PptInches(0.8), PptInches(8), PptInches(0.8))
tf = title3.text_frame
tf.text = "工具类 Skills"
p = tf.paragraphs[0]
p.font.size = PptPt(36)
p.font.bold = True
p.font.color.rgb = PptRGBColor(112, 173, 71)

content3 = slide3.shapes.add_textbox(PptInches(1.5), PptInches(2), PptInches(7), PptInches(4))
tf = content3.text_frame
tools_list = [
    "• file-organizer - 智能文件整理",
    "• mcp-builder - MCP服务器构建",
    "• webapp-testing - 前端测试工具",
    "• image-enhancer - 图片质量增强",
    "• video-downloader - 视频下载器",
    "• changelog-generator - 变更日志生成"
]
for tool in tools_list:
    p = tf.add_paragraph()
    p.text = tool
    p.font.size = PptPt(20)
    p.space_before = PptPt(12)

# 幻灯片4: 测试进度
slide4 = prs.slides.add_slide(prs.slide_layouts[6])
title4 = slide4.shapes.add_textbox(PptInches(1), PptInches(0.8), PptInches(8), PptInches(0.8))
tf = title4.text_frame
tf.text = "测试进度"
p = tf.paragraphs[0]
p.font.size = PptPt(36)
p.font.bold = True

# 添加进度数据
stats = slide4.shapes.add_textbox(PptInches(2), PptInches(2.5), PptInches(6), PptInches(3))
tf = stats.text_frame
p1 = tf.paragraphs[0]
p1.text = "已测试: 6/26"
p1.font.size = PptPt(32)
p1.font.color.rgb = PptRGBColor(0, 128, 0)
p1.space_after = PptPt(20)

p2 = tf.add_paragraph()
p2.text = "完成率: 23%"
p2.font.size = PptPt(32)
p2.font.color.rgb = PptRGBColor(68, 114, 196)

# 幻灯片5: 总结
slide5 = prs.slides.add_slide(prs.slide_layouts[6])
conclusion = slide5.shapes.add_textbox(PptInches(1), PptInches(2.5), PptInches(8), PptInches(2))
tf = conclusion.text_frame
p = tf.paragraphs[0]
p.text = "26个Skills\n探索无限创造力"
p.alignment = PP_ALIGN.CENTER
p.font.size = PptPt(42)
p.font.bold = True
p.font.color.rgb = PptRGBColor(42, 42, 42)

footer5 = slide5.shapes.add_textbox(PptInches(1), PptInches(6), PptInches(8), PptInches(0.8))
tf = footer5.text_frame
p = tf.paragraphs[0]
p.text = "由pptx skill自动生成 · 2025-01-19"
p.alignment = PP_ALIGN.CENTER
p.font.size = PptPt(12)
p.font.italic = True
p.font.color.rgb = PptRGBColor(150, 150, 150)

prs.save('Skill技能库介绍.pptx')
print("PPT演示文稿已创建: Skill技能库介绍.pptx")

print("\n所有文档生成完成!")
print("  - Skill测试报告.docx")
print("  - Skill技能库介绍.pptx")
