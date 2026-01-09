import random
from faker import Faker
from database_mongo import MongoDatabase
from datetime import datetime

fake = Faker('en_US') # American Locale

def generate_synthetic_data(num_records=20):
    db = MongoDatabase()
    print(f"🌱 Generating {num_records} synthetic American records...")

    vehicle_models = [
        {"model": "Ford F-150", "price": 55000},
        {"model": "Chevrolet Silverado", "price": 52000},
        {"model": "Toyota RAV4", "price": 35000},
        {"model": "Tesla Model Y", "price": 48000},
        {"model": "Honda CR-V", "price": 32000},
        {"model": "Jeep Grand Cherokee", "price": 42000}
    ]

    banks = ["Chase", "Bank of America", "Wells Fargo", "Citi", "Capital One"]

    for i in range(num_records):
        # 1. Basic Info (Always present)
        # --------------------------------
        customer_name = fake.name()
        vehicle = random.choice(vehicle_models)
        
        deal_id = f"DEAL-{fake.random_number(digits=5)}"
        
        deal_data = {
            "customer_info": {
                "name": customer_name,
                "phone": fake.phone_number(),
                "email": fake.email(),
                "address": fake.address().replace("\n", ", ")
            },
            "vehicle_info": {
                "model": vehicle["model"],
                "color": fake.color_name(),
                "vin": fake.vin(),
                "price": vehicle["price"]
            }
        }
        
        # 2. Decide how far this deal has progressed (Random status)
        # ---------------------------------------------------------
        pipeline_stage = random.choice(["Draft", "Finance_Pending", "Audit_Pending", "Closed_Won"])
        
        # If past draft, add Finance Info
        if pipeline_stage != "Draft":
            loan_amount = vehicle["price"] * 0.9 # 10% down
            deal_data["financial_info"] = {
                "bank": random.choice(banks),
                "loan_amount": int(loan_amount),
                "interest_rate": f"{random.uniform(3.5, 8.5):.2f}%",
                "term_months": random.choice([36, 48, 60, 72]),
                "credit_score": random.randint(600, 850)
            }

        # If past audit, add Compliance Info
        if pipeline_stage == "Closed_Won":
             deal_data["compliance_info"] = {
                "kyc_verified": True,
                "ofac_check": "Pass",
                "risk_score": random.choice(["Low", "Very Low"]),
                "verified_by": f"Officer {fake.last_name()}"
             }

        # Insert into DB
        role = "Sales Manager" # Simplified creator
        db.create_deal_entry({"deal_id": deal_id, "data": deal_data}, created_by_role=role)
        print(f"   + Created {pipeline_stage} deal for {customer_name} ({vehicle['model']})")

    print("\n✅ Data Seeding Complete!")

if __name__ == "__main__":
    generate_synthetic_data()
