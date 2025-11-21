#!/usr/bin/env python3
"""
创建月度预算表格
使用 openpyxl 创建带公式和格式的Excel文件
"""

from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.utils import get_column_letter
from datetime import datetime

# 创建工作簿
wb = Workbook()
ws = wb.active
ws.title = "月度预算"

# 设置列宽
ws.column_dimensions['A'].width = 20
for col in range(2, 7):
    ws.column_dimensions[get_column_letter(col)].width = 15

# 标题
ws['A1'] = "2025年度个人月度预算表"
ws['A1'].font = Font(name='微软雅黑', size=14, bold=True)
ws.merge_cells('A1:F1')
ws['A1'].alignment = Alignment(horizontal='center', vertical='center')

# 表头
headers = ['类别', '预算金额', '实际支出', '差异', '完成率', '备注']
for col, header in enumerate(headers, 1):
    cell = ws.cell(row=3, column=col)
    cell.value = header
    cell.font = Font(name='微软雅黑', bold=True, color='FFFFFF')
    cell.fill = PatternFill(start_color='4472C4', end_color='4472C4', fill_type='solid')
    cell.alignment = Alignment(horizontal='center', vertical='center')

# 收入类别（绿色标题）
ws['A4'] = "收入"
ws['A4'].font = Font(name='微软雅黑', bold=True, size=11)
ws['A4'].fill = PatternFill(start_color='92D050', end_color='92D050', fill_type='solid')
ws.merge_cells('A4:F4')

# 收入项目
income_items = [
    ('工资收入', 15000),
    ('副业收入', 3000),
    ('投资收益', 1000),
]

row = 5
for item, budget in income_items:
    ws[f'A{row}'] = item
    ws[f'B{row}'] = budget
    ws[f'B{row}'].font = Font(color='0000FF')  # 蓝色 - 输入值
    ws[f'C{row}'] = 0  # 实际支出初始为0
    ws[f'D{row}'] = f'=C{row}-B{row}'  # 差异公式
    ws[f'D{row}'].font = Font(color='000000')  # 黑色 - 公式
    ws[f'E{row}'] = f'=IF(B{row}=0,"-",C{row}/B{row})'  # 完成率
    ws[f'E{row}'].font = Font(color='000000')
    ws[f'E{row}'].number_format = '0.0%'
    row += 1

# 收入小计
income_total_row = row
ws[f'A{row}'] = "收入小计"
ws[f'A{row}'].font = Font(bold=True)
ws[f'B{row}'] = f'=SUM(B5:B{row-1})'
ws[f'C{row}'] = f'=SUM(C5:C{row-1})'
ws[f'D{row}'] = f'=C{row}-B{row}'
ws[f'E{row}'] = f'=IF(B{row}=0,"-",C{row}/B{row})'
ws[f'E{row}'].number_format = '0.0%'
for col in range(2, 6):
    ws.cell(row, col).font = Font(bold=True, color='000000')
    ws.cell(row, col).fill = PatternFill(start_color='E2EFDA', end_color='E2EFDA', fill_type='solid')
row += 1

# 空行
row += 1

# 支出类别（红色标题）
ws[f'A{row}'] = "支出"
ws[f'A{row}'].font = Font(name='微软雅黑', bold=True, size=11)
ws[f'A{row}'].fill = PatternFill(start_color='FF6B6B', end_color='FF6B6B', fill_type='solid')
ws.merge_cells(f'A{row}:F{row}')
row += 1

# 支出项目
expense_items = [
    ('房租', 3500, '每月固定'),
    ('餐饮', 2000, ''),
    ('交通', 500, ''),
    ('娱乐', 800, ''),
    ('购物', 1500, ''),
    ('学习', 1000, '书籍/课程'),
    ('储蓄', 5000, '定期存款'),
    ('其他', 500, ''),
]

expense_start_row = row
for item, budget, note in expense_items:
    ws[f'A{row}'] = item
    ws[f'B{row}'] = budget
    ws[f'B{row}'].font = Font(color='0000FF')
    ws[f'C{row}'] = 0
    ws[f'D{row}'] = f'=B{row}-C{row}'  # 支出差异是预算-实际
    ws[f'D{row}'].font = Font(color='000000')
    ws[f'E{row}'] = f'=IF(B{row}=0,"-",C{row}/B{row})'
    ws[f'E{row}'].font = Font(color='000000')
    ws[f'E{row}'].number_format = '0.0%'
    ws[f'F{row}'] = note
    row += 1

# 支出小计
expense_total_row = row
ws[f'A{row}'] = "支出小计"
ws[f'A{row}'].font = Font(bold=True)
ws[f'B{row}'] = f'=SUM(B{expense_start_row}:B{row-1})'
ws[f'C{row}'] = f'=SUM(C{expense_start_row}:C{row-1})'
ws[f'D{row}'] = f'=B{row}-C{row}'
ws[f'E{row}'] = f'=IF(B{row}=0,"-",C{row}/B{row})'
ws[f'E{row}'].number_format = '0.0%'
for col in range(2, 6):
    ws.cell(row, col).font = Font(bold=True, color='000000')
    ws.cell(row, col).fill = PatternFill(start_color='FFE699', end_color='FFE699', fill_type='solid')
row += 1

# 空行
row += 1

# 结余
ws[f'A{row}'] = "月度结余"
ws[f'A{row}'].font = Font(bold=True, size=11)
ws[f'B{row}'] = f'=B{income_total_row}-B{expense_total_row}'
ws[f'C{row}'] = f'=C{income_total_row}-C{expense_total_row}'
ws[f'D{row}'] = f'=C{row}-B{row}'
for col in range(2, 5):
    ws.cell(row, col).font = Font(bold=True, color='000000', size=11)
    ws.cell(row, col).fill = PatternFill(start_color='D9E1F2', end_color='D9E1F2', fill_type='solid')

# 数字格式
for r in range(5, row + 1):
    for col in ['B', 'C', 'D']:
        if ws[f'{col}{r}'].value is not None:
            ws[f'{col}{r}'].number_format = '#,##0;(#,##0);-'
            ws[f'{col}{r}'].alignment = Alignment(horizontal='right')

# 添加边框
thin_border = Border(
    left=Side(style='thin'),
    right=Side(style='thin'),
    top=Side(style='thin'),
    bottom=Side(style='thin')
)

for r in range(3, row + 1):
    for col in range(1, 7):
        ws.cell(r, col).border = thin_border

# 底部说明
row += 2
ws[f'A{row}'] = f"创建日期: {datetime.now().strftime('%Y-%m-%d')}"
ws[f'A{row}'].font = Font(size=9, color='808080')
row += 1
ws[f'A{row}'] = "说明: 蓝色数字为可修改的预算/实际值，黑色为自动计算公式"
ws[f'A{row}'].font = Font(size=9, color='808080')

# 保存文件
output_file = "月度预算表-2025.xlsx"
wb.save(output_file)
print(f"预算表已创建: {output_file}")
print(f"  - 收入类别: {len(income_items)}项")
print(f"  - 支出类别: {len(expense_items)}项")
print(f"  - 包含自动计算公式: 差异、完成率、小计、结余")
print(f"  - 颜色编码: 蓝色(输入值) 黑色(公式) 绿色(收入) 红色(支出)")
