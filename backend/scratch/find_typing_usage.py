import re

with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

# Find occurrences of getTypingStatus or setTypingStatus outside of TouristChatPanel
matches = re.finditer(r'getTypingStatus|setTypingStatus', text)
for m in matches:
    start_line = text.count('\n', 0, m.start()) + 1
    # print 3 lines before and after
    print(f"Line {start_line}: {text.split('\n')[start_line-1]}")
