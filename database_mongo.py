import pymongo
from datetime import datetime
import os

class MongoDatabase:
    def __init__(self, uri="mongodb://localhost:27017/", db_name="voice_crm_v2"):
        try:
            self.client = pymongo.MongoClient(uri, serverSelectionTimeoutMS=2000) # Short timeout for dev
            self.db = self.client[db_name]
            self.deals = self.db.deals
            self.inventory = self.db.inventory  # New Collection
            self.audit_log = self.db.audit_log
            # Test connection
            self.client.server_info()
            print("🟢 Connected to MongoDB.")
        except Exception as e:
            print("⚠️  MongoDB Connection Failed. Falling back to Mock Mode (InMemory).")
            self.client = None
            self.deals = [] 
            self.inventory = [] # Mock list
            self.audit_log = []

    def search_inventory(self, query_model):
        """
        Searches for cars matching the model name (case-insensitive).
        """
        query_model = query_model.lower() if query_model else ""
        results = []
        
        if self.client:
            # MongoDB Regex Search
            cursor = self.inventory.find({"model": {"$regex": query_model, "$options": "i"}})
            results = list(cursor)
        else:
            # Mock Search
            for car in self.inventory:
                if query_model in car["model"].lower():
                    results.append(car)
        
        return results

    def create_deal_entry(self, deal_data, created_by_role):
        """
        Creates a deal with 'visibility' metadata.
        Structure:
        {
           "deal_id": "...",
           "data": {
               "customer_info": { ... },     # Visible to Sales, F&I, Compliance
               "vehicle_info": { ... },      # Visible to Sales, F&I, Compliance
               "financial_info": { ... },    # Visible to F&I, Compliance
               "compliance_info": { ... }    # Visible to Compliance only
           },
           "status": "New",
           "audit_trail": [ ... ]
        }
        """
        document = {
            "deal_id": deal_data.get("deal_id", f"D-{int(datetime.now().timestamp())}"),
            "data": deal_data.get("data", {}),
            "status": "Draft",
            "audit_trail": [{
                "action": "Created",
                "role": created_by_role,
                "timestamp": datetime.now().isoformat()
            }]
        }
        
        if self.client:
            result = self.deals.insert_one(document)
            return str(result.inserted_id)
        else:
            self.deals.append(document)
            return document["deal_id"]

    def get_deal(self, deal_id):
        if self.client:
            return self.deals.find_one({"deal_id": deal_id})
        else:
            for d in self.deals:
                if d["deal_id"] == deal_id:
                    return d
            return None

    def update_deal_section(self, deal_id, section_name, section_data, updated_by_role):
        """
        Updates a specific section of the data (e.g., adding financial_info).
        """
        update_query = {
            "$set": {f"data.{section_name}": section_data},
            "$push": {
                "audit_trail": {
                    "action": f"Updated {section_name}",
                    "role": updated_by_role,
                    "timestamp": datetime.now().isoformat()
                }
            }
        }
        
        if self.client:
            self.deals.update_one({"deal_id": deal_id}, update_query)
        else:
            deal = self.get_deal(deal_id)
            if deal:
                if "data" not in deal: deal["data"] = {}
                deal["data"][section_name] = section_data
                deal["audit_trail"].append({
                    "action": f"Updated {section_name}",
                    "role": updated_by_role,
                    "timestamp": datetime.now().isoformat()
                })

    def get_all_deals_raw(self):
        """Debugging tool to see full DB state."""
        if self.client:
            return list(self.deals.find({}, {"_id": 0}))
        return self.deals
