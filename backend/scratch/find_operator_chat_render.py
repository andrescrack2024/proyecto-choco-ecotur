with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\components\OperatorDashboard.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re
matches = re.finditer(r'activeChatName', text)
for m in matches:
    start_line = text.count('\n', 0, m.start()) + 1
    print(f"Line {start_line}: {text.split('\n')[start_line-1].strip()}")
