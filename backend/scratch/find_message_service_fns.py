with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\backend\back-end\services\messages.py', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'def\s+[a-zA-Z0-9_]+', text)
for m in matches:
    print(m.group(0))
