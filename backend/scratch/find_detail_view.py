with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'const\s+ExperienceDetailView\s*=', text, re.IGNORECASE)
for m in matches:
    start_line = text.count('\n', 0, m.start()) + 1
    print(f"Line {start_line}: {text.split('\n')[start_line-1]}")
