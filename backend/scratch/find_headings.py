with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'<h[1-4][^>]*>.*?</h[1-4]>', text, re.IGNORECASE)
for m in matches:
    start_line = text.count('\n', 0, m.start()) + 1
    # Avoid printing raw emojis to prevent cp1252 error, just print ascii characters
    clean_text = m.group(0).encode('ascii', errors='replace').decode('ascii')
    print(f"Line {start_line}: {clean_text}")
