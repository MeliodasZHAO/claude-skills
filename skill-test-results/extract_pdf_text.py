#!/usr/bin/env python3
"""
提取PDF文本 - pdf skill测试
"""
import pdfplumber

# 提取会议纪要
pdf_path = 'test-materials/Board-Meeting-Minutes.pdf'
output_txt = 'meeting-minutes-extracted.txt'

print(f"提取PDF文本: {pdf_path}")
text_content = []

with pdfplumber.open(pdf_path) as pdf:
    print(f"  总页数: {len(pdf.pages)}")
    for i, page in enumerate(pdf.pages, 1):
        text = page.extract_text()
        if text:
            text_content.append(f"=== 第 {i} 页 ===\n{text}\n")

with open(output_txt, 'w', encoding='utf-8') as f:
    f.write('\n'.join(text_content))

print(f"文本已提取: {output_txt}")
print(f"  提取字数: {len(''.join(text_content))} 字符")

# 同时提取sample.pdf
sample_path = 'test-materials/sample.pdf'
sample_output = 'sample-extracted.txt'

with pdfplumber.open(sample_path) as pdf:
    sample_text = []
    for page in pdf.pages:
        text = page.extract_text()
        if text:
            sample_text.append(text)

with open(sample_output, 'w', encoding='utf-8') as f:
    f.write('\n'.join(sample_text))

print(f"\n也提取了: {sample_path} -> {sample_output}")
