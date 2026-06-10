import os
for root, dirs, files in os.walk(r"c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend"):
    if "node_modules" in root or "dist" in root:
        continue
    for file in files:
        if file.endswith((".css", ".html", ".js", ".jsx")):
            filepath = os.path.join(root, file)
            with open(filepath, "r", encoding="utf-8", errors="ignore") as f:
                for idx, line in enumerate(f, 1):
                    if "font-custom" in line or "custom-serif" in line or "font-family" in line or "fontFamily" in line:
                        print(f"{file}:{idx}: {line.strip()[:100]}")
