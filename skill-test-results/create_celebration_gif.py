#!/usr/bin/env python3
"""
创建庆祝GIF动画 - Slack优化
使用PIL创建简单的动画效果
"""

from PIL import Image, ImageDraw, ImageFont
import math

# 参数
WIDTH = 128
HEIGHT = 128
FRAMES = 12
DURATION = 100  # 每帧毫秒数

# 颜色（限制到32色以符合Slack emoji要求）
BG_COLOR = (255, 248, 240)  # 浅橙色背景
STAR_COLOR = (255, 165, 0)  # 橙色
SPARKLE_COLOR = (255, 215, 0)  # 金色

def create_celebration_gif():
    frames = []

    for i in range(FRAMES):
        # 创建新帧
        img = Image.new('RGB', (WIDTH, HEIGHT), BG_COLOR)
        draw = ImageDraw.Draw(img)

        # 动画进度（0到1）
        progress = i / FRAMES
        angle = progress * 2 * math.pi

        # 中心星星（脉动效果）
        center_x, center_y = WIDTH // 2, HEIGHT // 2
        pulse = 1 + 0.3 * math.sin(angle * 2)
        star_size = int(30 * pulse)

        # 绘制5角星
        points = []
        for j in range(5):
            # 外点
            outer_angle = angle + j * 2 * math.pi / 5 - math.pi / 2
            points.append((
                center_x + star_size * math.cos(outer_angle),
                center_y + star_size * math.sin(outer_angle)
            ))
            # 内点
            inner_angle = outer_angle + math.pi / 5
            inner_size = star_size * 0.4
            points.append((
                center_x + inner_size * math.cos(inner_angle),
                center_y + inner_size * math.sin(inner_angle)
            ))

        draw.polygon(points, fill=STAR_COLOR, outline=STAR_COLOR)

        # 旋转的小闪光点
        for k in range(6):
            sparkle_angle = angle + k * 2 * math.pi / 6
            sparkle_dist = 45 + 5 * math.sin(angle * 3 + k)
            sparkle_x = center_x + sparkle_dist * math.cos(sparkle_angle)
            sparkle_y = center_y + sparkle_dist * math.sin(sparkle_angle)
            sparkle_size = 3 + 2 * math.sin(angle * 2 + k)

            draw.ellipse([
                sparkle_x - sparkle_size,
                sparkle_y - sparkle_size,
                sparkle_x + sparkle_size,
                sparkle_y + sparkle_size
            ], fill=SPARKLE_COLOR)

        frames.append(img)

    # 保存为GIF
    output_path = 'celebration-emoji.gif'
    frames[0].save(
        output_path,
        save_all=True,
        append_images=frames[1:],
        duration=DURATION,
        loop=0,
        optimize=True,
        colors=32  # 限制颜色数以减小文件大小
    )

    # 检查文件大小
    import os
    file_size = os.path.getsize(output_path)
    file_size_kb = file_size / 1024

    print(f"GIF已创建: {output_path}")
    print(f"  尺寸: {WIDTH}x{HEIGHT}")
    print(f"  帧数: {FRAMES}")
    print(f"  帧率: {1000//DURATION} FPS")
    print(f"  文件大小: {file_size_kb:.1f} KB")

    if file_size_kb > 64:
        print(f"  ⚠️  警告: 超过Slack emoji 64KB限制")
    else:
        print(f"  ✓ 符合Slack emoji要求")

    return output_path

if __name__ == '__main__':
    create_celebration_gif()
