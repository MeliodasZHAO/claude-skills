#!/usr/bin/env python3
"""
探索轨迹 (Paths of Discovery)
A visual philosophy expressed through geometric abstraction
"""

from reportlab.lib.pagesizes import A3, landscape
from reportlab.pdfgen import canvas
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import random
import math

# Canvas setup - landscape A3 for visual impact
width, height = landscape(A3)
pdf_path = "paths-of-discovery.pdf"
c = canvas.Canvas(pdf_path, pagesize=landscape(A3))

# Color palette - carefully calibrated journey from cool to warm
COLOR_DEEP_BLUE = (0.15, 0.2, 0.3)
COLOR_COOL_GRAY = (0.45, 0.5, 0.55)
COLOR_WARM_BEIGE = (0.92, 0.88, 0.8)
COLOR_SOFT_ORANGE = (0.85, 0.47, 0.34)
COLOR_ACCENT_YELLOW = (0.95, 0.75, 0.3)
COLOR_BG = (0.98, 0.97, 0.95)

def set_color(color_tuple):
    """Helper to set RGB color"""
    c.setFillColorRGB(*color_tuple)
    c.setStrokeColorRGB(*color_tuple)

# Background
set_color(COLOR_BG)
c.rect(0, 0, width, height, fill=1, stroke=0)

# Seed for reproducibility
random.seed(42)

# LAYER 1: Dense node network on the left (complexity)
set_color(COLOR_DEEP_BLUE)
c.setLineWidth(0.3)

node_count = 40
left_zone_x = width * 0.15
left_zone_width = width * 0.25
left_zone_y = height * 0.3
left_zone_height = height * 0.4

nodes = []
for i in range(node_count):
    x = left_zone_x + random.random() * left_zone_width
    y = left_zone_y + random.random() * left_zone_height
    nodes.append((x, y))

    # Draw node
    radius = random.uniform(1.5, 4)
    c.circle(x, y, radius, fill=1, stroke=0)

# Connect nearby nodes with subtle lines
c.setStrokeAlpha(0.15)
c.setLineWidth(0.2)
for i, (x1, y1) in enumerate(nodes):
    for j, (x2, y2) in enumerate(nodes[i+1:], i+1):
        dist = math.sqrt((x2-x1)**2 + (y2-y1)**2)
        if dist < 60:
            c.line(x1, y1, x2, y2)

c.setStrokeAlpha(1)

# LAYER 2: Gradient circles - transition zone
gradient_circles = [
    (width * 0.38, height * 0.65, 80, COLOR_COOL_GRAY, 0.3),
    (width * 0.42, height * 0.45, 60, COLOR_COOL_GRAY, 0.25),
    (width * 0.50, height * 0.55, 100, COLOR_WARM_BEIGE, 0.4),
    (width * 0.58, height * 0.35, 70, COLOR_WARM_BEIGE, 0.35),
]

for x, y, r, color, alpha in gradient_circles:
    set_color(color)
    c.setFillAlpha(alpha)
    c.circle(x, y, r, fill=1, stroke=0)
    c.setFillAlpha(1)

# LAYER 3: Path lines - showing the journey
c.setLineWidth(1.5)
c.setStrokeAlpha(0.6)

# Path 1: curving upward
set_color(COLOR_SOFT_ORANGE)
path1 = c.beginPath()
path1.moveTo(width * 0.35, height * 0.3)
path1.curveTo(width * 0.45, height * 0.5, width * 0.55, height * 0.6, width * 0.7, height * 0.65)
c.drawPath(path1, stroke=1, fill=0)

# Path 2: more direct
set_color(COLOR_ACCENT_YELLOW)
c.setLineWidth(1.2)
path2 = c.beginPath()
path2.moveTo(width * 0.4, height * 0.4)
path2.lineTo(width * 0.75, height * 0.5)
c.drawPath(path2, stroke=1, fill=0)

c.setStrokeAlpha(1)

# LAYER 4: Destination markers - sparse circles on right (clarity)
destinations = [
    (width * 0.75, height * 0.65, 12, COLOR_SOFT_ORANGE),
    (width * 0.82, height * 0.50, 8, COLOR_ACCENT_YELLOW),
    (width * 0.78, height * 0.72, 6, COLOR_WARM_BEIGE),
]

for x, y, r, color in destinations:
    set_color(color)
    c.setLineWidth(1.5)
    c.circle(x, y, r, fill=0, stroke=1)
    c.setFillAlpha(0.3)
    c.circle(x, y, r, fill=1, stroke=0)
    c.setFillAlpha(1)

# LAYER 5: Geometric accents - squares and rectangles
set_color(COLOR_DEEP_BLUE)
c.setLineWidth(0.8)
c.setFillAlpha(0.15)
c.rect(width * 0.12, height * 0.15, 40, 40, fill=1, stroke=1)
c.setFillAlpha(1)

set_color(COLOR_COOL_GRAY)
c.setLineWidth(0.5)
c.rect(width * 0.60, height * 0.25, 60, 25, fill=0, stroke=1)

# LAYER 6: Typography - minimal, essential only
set_color(COLOR_DEEP_BLUE)

# Main title - subtle, upper area
c.setFont("Helvetica", 9)
c.drawString(width * 0.15, height * 0.82, "PATHS OF DISCOVERY")

# Key nodes - tiny labels
c.setFont("Helvetica", 6)
c.setFillAlpha(0.6)
c.drawString(width * 0.15, height * 0.25, "origin")
c.drawString(width * 0.42, height * 0.58, "transition")
c.drawString(width * 0.76, height * 0.76, "clarity")

# Coordinate system reference (abstract)
c.setFont("Helvetica", 5)
c.drawString(width * 0.88, height * 0.12, "42°N")
c.drawString(width * 0.88, height * 0.08, "sys.2025")

c.setFillAlpha(1)

# LAYER 7: Fine detail marks - systematic observation
set_color(COLOR_COOL_GRAY)
c.setLineWidth(0.3)
c.setStrokeAlpha(0.4)

# Small tick marks along an invisible axis
for i in range(20):
    x = width * 0.25 + i * 15
    y = height * 0.20
    c.line(x, y, x, y + (3 if i % 5 == 0 else 1.5))

c.setStrokeAlpha(1)

# Save the PDF
c.save()
print(f"Design created: {pdf_path}")
print("  Philosophy: Paths of Discovery")
print("  Format: Landscape A3 PDF")
print("  Aesthetic: Geometric abstraction, minimal typography, spatial storytelling")
