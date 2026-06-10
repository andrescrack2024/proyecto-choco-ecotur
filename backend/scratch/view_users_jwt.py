with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\backend\back-end\services\users.py', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'def\s+get_current_user_info', text)
for m in matches:
    start_line = text.count('\n', 0, m.start()) + 1
    for j in range(max(0, start_line-5), min(len(text.split('\n')), start_line+15)):
        print(f"{j+1}: {text.split('\n')[j].strip()}")
