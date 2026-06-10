import re

with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'filteredExperiences' in line or 'dbExperiences' in line:
        print(f"{i+1}: {line.strip()}")
