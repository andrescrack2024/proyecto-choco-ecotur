from pymongo import MongoClient
client = MongoClient("mongodb://localhost:27017")
db = client["ecotur_db"]
print("Original indexes:", list(db.reviews.list_indexes()))
try:
    db.reviews.drop_index("tourist_id_1_operator_id_1_service_name_1")
    print("✓ Unique index dropped successfully!")
except Exception as e:
    print("Index drop failed or index did not exist:", e)
print("Current indexes:", list(db.reviews.list_indexes()))
