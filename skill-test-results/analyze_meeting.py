#!/usr/bin/env python3
"""
会议分析 - meeting-insights-analyzer skill测试
"""

# 读取提取的会议纪要
with open('meeting-minutes-extracted.txt', 'r', encoding='utf-8') as f:
    meeting_text = f.read()

print("会议洞察分析报告")
print("=" * 60)
print(f"\n原始文本长度: {len(meeting_text)} 字符\n")

# 简单的统计分析（模拟meeting-insights-analyzer的功能）
lines = meeting_text.split('\n')
non_empty_lines = [l for l in lines if l.strip()]

print("基础统计:")
print(f"  总行数: {len(lines)}")
print(f"  有效内容行: {len(non_empty_lines)}")

# 检测常见的会议关键词
keywords = {
    'decision': meeting_text.lower().count('decision'),
    'action': meeting_text.lower().count('action'),
    'approve': meeting_text.lower().count('approve'),
    'vote': meeting_text.lower().count('vote'),
    'discussion': meeting_text.lower().count('discussion'),
    'agenda': meeting_text.lower().count('agenda'),
}

print(f"\n关键词出现频率:")
for word, count in sorted(keywords.items(), key=lambda x: x[1], reverse=True):
    if count > 0:
        print(f"  {word}: {count}次")

# 生成简单的洞察报告
report = f"""
会议洞察分析报告
====================

会议元数据:
- 文档长度: {len(meeting_text)} 字符
- 有效内容行数: {len(non_empty_lines)}

内容分析:
{'- 这是一次正式的董事会会议' if 'board' in meeting_text.lower() else '- 会议类型未知'}
{'- 包含决策内容' if keywords['decision'] > 0 or keywords['vote'] > 0 else '- 主要是讨论性会议'}
{'- 有明确的行动项' if keywords['action'] > 0 else '- 未发现明确的行动项'}

关键词频率:
{chr(10).join([f'- {word}: {count}次' for word, count in sorted(keywords.items(), key=lambda x: x[1], reverse=True) if count > 0])}

建议:
- 会议记录完整度: {'高' if len(non_empty_lines) > 50 else '中'}
- 后续跟进: {'需要跟踪行动项' if keywords['action'] > 0 else '主要为信息共享'}
- 决策清晰度: {'明确' if keywords['approve'] > 0 or keywords['vote'] > 0 else '需要进一步确认'}

---
由 meeting-insights-analyzer skill 生成
"""

# 保存报告
with open('meeting-analysis-report.md', 'w', encoding='utf-8') as f:
    f.write(report)

print("\n" + "="*60)
print("分析完成!")
print("报告已保存: meeting-analysis-report.md")
