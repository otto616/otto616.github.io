"""Turns a portrait into the grid of dots drawn in the hero.

Usage: python scripts/build-portrait.py photo.jpg   (needs opencv-python-headless and numpy)
Writes src/data/portrait.json (columns, rows and one base64 byte per cell, 0 = no dot)
and src/assets/portrait-dots.png.
"""
import base64
import json
import sys

import cv2
import numpy as np

COLS = 120
# The white shirt blends into the backdrop, so its outline is traced by hand (fractions of width and height).
SHOULDERS = [(0.30, 0.69), (0.21, 0.74), (0.09, 0.79), (0, 0.86), (0, 1), (1, 1), (1, 0.84), (0.92, 0.78), (0.80, 0.74), (0.70, 0.70)]

image = cv2.imread(sys.argv[1])
image = cv2.resize(image, (832, round(image.shape[0] * 832 / image.shape[1])), interpolation=cv2.INTER_AREA)
h, w = image.shape[:2]

# Cut the person out of the plain backdrop.
mask = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
cv2.ellipse(mask, (w // 2, int(h * 0.42)), (int(w * 0.27), int(h * 0.33)), 0, 0, 360, cv2.GC_PR_FGD, -1)
cv2.ellipse(mask, (w // 2, int(h * 0.42)), (int(w * 0.18), int(h * 0.24)), 0, 0, 360, cv2.GC_FGD, -1)
cv2.rectangle(mask, (int(w * 0.2), int(h * 0.88)), (int(w * 0.8), h), cv2.GC_PR_FGD, -1)
mask[: int(h * 0.04)] = cv2.GC_BGD
mask[: int(h * 0.7), : int(w * 0.1)] = cv2.GC_BGD
mask[: int(h * 0.7), int(w * 0.9) :] = cv2.GC_BGD
cv2.grabCut(image, mask, None, np.zeros((1, 65)), np.zeros((1, 65)), 8, cv2.GC_INIT_WITH_MASK)
person = np.isin(mask, (cv2.GC_FGD, cv2.GC_PR_FGD)).astype(np.uint8)
count, labels, stats, _ = cv2.connectedComponentsWithStats(person)
person = (labels == 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])).astype(np.uint8)

person = cv2.erode(person, np.ones((3, 3), np.uint8), iterations=2)
shirt = np.zeros((h, w), np.uint8)
cv2.fillPoly(shirt, [np.array([(x * w, y * h) for x, y in SHOULDERS], np.int32)], 1)
shirt[person == 1] = 0

light = cv2.cvtColor(cv2.bilateralFilter(image, 9, 30, 7), cv2.COLOR_BGR2LAB)[:, :, 0].astype(np.float32)
low, high = np.percentile(light[person == 1], (4, 96))
light = np.clip((light - low) / (high - low), 0, 1) ** 1.6
collar = cv2.dilate(person, np.ones((9, 9), np.uint8)) & shirt
light[shirt == 1] = 0.42
light[collar == 1] = 0.12
person |= shirt

rows = round(COLS * h / w)
cell = lambda a: cv2.resize(a.astype(np.float32), (COLS, rows), interpolation=cv2.INTER_AREA)
dots = np.where(cell(person) > 0.5, 0.07 + 0.93 * cell(light), 0)
data = np.round(dots * 255).astype(np.uint8)
json.dump({"cols": COLS, "rows": rows, "dots": base64.b64encode(data.tobytes()).decode()}, open("src/data/portrait.json", "w"))
print(COLS, rows, int((data > 0).sum()))

# Still version for browsers without WebGL or JavaScript.
size = 9
still = np.zeros((rows * size, COLS * size, 4), np.uint8)
still[:, :, :3] = 255
for y, x in zip(*np.nonzero(data)):
    alpha = np.zeros((size * 4, size * 4), np.uint8)
    cv2.circle(alpha, (size * 2, size * 2), round(size * 2 * (data[y, x] / 255) ** 0.5), 255, -1)
    still[y * size : (y + 1) * size, x * size : (x + 1) * size, 3] = cv2.resize(alpha, (size, size), interpolation=cv2.INTER_AREA)
cv2.imwrite("src/assets/portrait-dots.png", still)
