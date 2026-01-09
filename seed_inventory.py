from faker import Faker
from database_mongo import MongoDatabase
import random

fake = Faker()
db = MongoDatabase()

def seed_inventory():
    print("🚗 Seeding Inventory...")
    
    car_models = [
        "Tesla Model 3", "Tesla Model Y", "Toyota Camry", "Toyota RAV4", 
        "Ford F-150", "Ford Mustang", "Honda Civic", "Honda CR-V", 
        "BMW 3 Series", "Mercedes C-Class"
    ]
    
    colors = ["Red", "Blue", "Black", "White", "Silver", "Grey"]
    
    count = 0
    for _ in range(30): # Add 30 random cars
        model = random.choice(car_models)
        entry = {
            "model": model,
            "year": random.randint(2020, 2025),
            "color": random.choice(colors),
            "price": random.randint(25000, 80000),
            "vin": fake.license_plate(),
            "status": "Available"
        }
        
        if db.client:
            db.inventory.insert_one(entry)
        else:
            db.inventory.append(entry)
        count += 1
        
    print(f"✅ Added {count} cars to Inventory.")

if __name__ == "__main__":
    seed_inventory()
