with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\services\api.js', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'export const\s+([a-zA-Z0-9_]+)', text)
for m in matches:
    print(m.group(1))
