with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\services\api.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'getTypingStatus' in line:
        for j in range(max(0, i-2), min(len(lines), i+15)):
            print(f"{j+1}: {lines[j].strip()}")
