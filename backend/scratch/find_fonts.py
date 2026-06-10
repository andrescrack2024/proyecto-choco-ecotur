with open(r"c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx", "r", encoding="utf-8") as f:
    for idx, line in enumerate(f, 1):
        if "font-" in line or "fontFamily" in line or "italic" in line or "serif" in line or "Tadó Ecotur" in line or "Ecotur" in line:
            if len(line.strip()) < 120:
                print(f"{idx}: {line.strip()}")
            else:
                print(f"{idx}: {line.strip()[:100]}...")
