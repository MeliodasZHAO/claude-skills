#!/usr/bin/env python3
"""
视频下载 - video-downloader skill测试
"""
import yt_dlp
import os

url_file = 'test-materials/视频url.txt'
output_dir = 'downloaded-videos'

os.makedirs(output_dir, exist_ok=True)

with open(url_file, 'r', encoding='utf-8') as f:
    url = f.read().strip()

print(f"下载视频: {url}")

ydl_opts = {
    'format': 'best[height<=720]',  # 720p
    'outtmpl': f'{output_dir}/%(title)s.%(ext)s',
    'quiet': False,
    'no_warnings': False,
}

try:
    with yt_dlp.YoutubeDL(ydl_opts) as ydl:
        info = ydl.extract_info(url, download=True)
        print(f"\n下载完成!")
        print(f"  标题: {info.get('title', 'Unknown')}")
        print(f"  时长: {info.get('duration', 0)}秒")
        print(f"  格式: {info.get('ext', 'Unknown')}")
        print(f"  保存位置: {output_dir}/")
except Exception as e:
    print(f"下载失败: {e}")
