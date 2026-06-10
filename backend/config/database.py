import os
from pymongo import MongoClient
from pymongo.errors import ConnectionFailure
from typing import Optional

class MongoDatabase:
    client: Optional[MongoClient] = None
    db = None

    @classmethod
    def connect_db(cls):
        try:
            mongo_uri = os.environ.get("MONGO_URI", "mongodb://localhost:27017")
            db_name = "ecotur_db"
            if "localhost" not in mongo_uri and "/" in mongo_uri.split("://")[-1]:
                path_part = mongo_uri.split("://")[-1].split("/")[-1]
                if "?" in path_part:
                    path_part = path_part.split("?")[0]
                if path_part:
                    db_name = path_part
            
            cls.client = MongoClient(mongo_uri)
            cls.db = cls.client[db_name]
            # Test connection
            cls.client.admin.command('ping')
            print(f"MongoDB conectado a la base de datos: {db_name}")
            return cls.db
        except ConnectionFailure as e:
            print(f"Error al conectar MongoDB: {e}")
            raise

    @classmethod
    def close_db(cls):
        if cls.client:
            cls.client.close()
            print("Conexión cerrada")

    @classmethod
    def get_db(cls):
        if cls.db is None:
            cls.connect_db()
        return cls.db

database = MongoDatabase()
