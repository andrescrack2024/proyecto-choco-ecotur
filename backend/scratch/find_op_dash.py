with open(r"c:\Users\Sharli\Documents\Proyecto Choco Ecotur\frontend\src\App.jsx", "r", encoding="utf-8") as f:
    for idx, line in enumerate(f, 1):
        if "OperatorDashboard" in line or "view === 'operator'" in line:
            print(f"{idx}: {line.strip()[:100]}")
