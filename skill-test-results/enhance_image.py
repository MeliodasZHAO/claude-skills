#!/usr/bin/env python3
"""
图片增强 - image-enhancer skill测试
"""
import cv2
import numpy as np
from PIL import Image

input_path = 'test-materials/blurry-image.png'
output_path = 'enhanced-image.png'

print(f"增强图片: {input_path}")

# 读取图片
img = cv2.imread(input_path)
if img is None:
    print("无法读取图片")
    exit(1)

print(f"  原始尺寸: {img.shape[1]}x{img.shape[0]}")

# 1. 锐化处理
kernel_sharpening = np.array([[-1,-1,-1],
                               [-1, 9,-1],
                               [-1,-1,-1]])
sharpened = cv2.filter2D(img, -1, kernel_sharpening)

# 2. 降噪
denoised = cv2.fastNlMeansDenoisingColored(sharpened, None, 10, 10, 7, 21)

# 3. 对比度增强
lab = cv2.cvtColor(denoised, cv2.COLOR_BGR2LAB)
l, a, b = cv2.split(lab)
clahe = cv2.createCLAHE(clipLimit=3.0, tileGridSize=(8,8))
cl = clahe.apply(l)
enhanced_lab = cv2.merge((cl,a,b))
enhanced = cv2.cvtColor(enhanced_lab, cv2.COLOR_LAB2BGR)

# 4. 提升分辨率（双三次插值）
height, width = enhanced.shape[:2]
upscaled = cv2.resize(enhanced, (width*2, height*2), interpolation=cv2.INTER_CUBIC)

# 保存结果
cv2.imwrite(output_path, upscaled)

print(f"增强完成: {output_path}")
print(f"  增强后尺寸: {upscaled.shape[1]}x{upscaled.shape[0]}")
print(f"  处理步骤: 锐化 + 降噪 + 对比度增强 + 2倍放大")

# 获取文件大小
import os
original_size = os.path.getsize(input_path) / 1024
enhanced_size = os.path.getsize(output_path) / 1024
print(f"  原始大小: {original_size:.1f} KB")
print(f"  增强后大小: {enhanced_size:.1f} KB")
