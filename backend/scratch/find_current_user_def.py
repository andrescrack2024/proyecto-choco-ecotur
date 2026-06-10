import os
import glob

files = glob.glob(r'c:\Users\Sharli\Documents\Proyecto Choco Ecotur\backend\back-end\**\*.py', recursive=True)
for file in files:
    try:
        with open(file, 'r', encoding='utf-8') as f:
            text = f.read()
        if 'def get_current_user' in text:
            print(f"Found in {file}")
    except Exception as e:
        pass
