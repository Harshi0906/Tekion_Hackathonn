from datetime import datetime

class CRMService:
    def __init__(self, db):
        self.db = db

    def execute_update(self, data):
        """
        Updates the CRM database based on valid data.
        """
        print("🗄️  Updating CRM Database...")
        
        customer_name = data.get("customer_name")
        action_type = data.get("action_type")
        
        # 1. Find or Create Customer
        customer = self.db.find_customer_by_name(customer_name)
        if not customer:
            print(f"   + Creating new customer: {customer_name}")
            customer = self.db.create_customer(customer_name)
        else:
            print(f"   -> Found existing customer: {customer_name} (ID: {customer['id']})")

        # 2. Handle Action
        if action_type == "CAR_PURCHASE":
            deal = {
                "customer_id": customer["id"],
                "customer_name": customer["name"],
                "vehicle_model": data.get("vehicle_model"),
                "payment_type": data.get("payment_type"),
                "status": "Closed Won",
                "date": datetime.now().isoformat()
            }
            self.db.create_deal(deal)
            self.db.log_action(f"Auto-updated via AI voice input: Sale recorded for {customer_name}")
            print("   ✅ Deal Closed & Recorded!")
        
        elif action_type == "INQUIRY":
             self.db.log_action(f"Lead updated: {customer_name} interested in {data.get('vehicle_model')}")
             print("   ✅ Lead Interest Recorded!")

        else:
            print(f"   ℹ️  Action type '{action_type}' logged but no specific handler defined.")
