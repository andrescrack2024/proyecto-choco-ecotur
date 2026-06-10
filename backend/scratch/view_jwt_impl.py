with open(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\backend\back-end\config\jwt.py', 'r', encoding='utf-8') as f:
    lines = f.readlines()

for i, line in enumerate(lines):
    if 'def get_current_user' in line:
        for j in range(max(0, i-5), min(len(lines), i+20)):
            print(f"{j+1}: {lines[j].strip()}")
        print("-" * 40)
