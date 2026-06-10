with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re
keywords = ['destinos', 'nosotros', 'destino', 'sobre', 'about']
for kw in keywords:
    matches = list(re.finditer(re.escape(kw), text, re.IGNORECASE))
    print(f"Keyword '{kw}': {len(matches)} occurrences")
    for m in matches[:10]:
        start_line = text.count('\n', 0, m.start()) + 1
        line_content = text.split('\n')[start_line-1].strip()
        print(f"  Line {start_line}: {line_content}")
