with open(r"c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx", "r", encoding="utf-8") as f:
    for idx, line in enumerate(f, 1):
        if "handleLoginSubmit" in line or "setView" in line or "role ===" in line or "role =" in line:
            if len(line.strip()) < 120:
                print(f"{idx}: {line.strip()}")
