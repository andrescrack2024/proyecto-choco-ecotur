with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\components\OperatorDashboard.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

import re
keywords = ['getConversation', 'sendMessage', 'typing', 'is_typing', 'setTypingStatus', 'getTypingStatus']
for kw in keywords:
    matches = list(re.finditer(re.escape(kw), text))
    print(f"Keyword '{kw}': {len(matches)} occurrences")
    for m in matches[:5]:
        start_line = text.count('\n', 0, m.start()) + 1
        print(f"  Line {start_line}: {text.split('\n')[start_line-1].strip()}")
