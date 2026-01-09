from database_mongo import MongoDatabase
from rbac_service import RBACService
import json

def print_view(role, data):
    print(f"\n👀 View for Role: [{role}]")
    print(json.dumps(data, indent=2))
    print("-" * 40)

def run_workflow():
    # Initialize Systems
    db = MongoDatabase()
    rbac = RBACService()

    print("🚀 STORAGE: Initializing New Deal Flow")

    # --- STEP 1: Sales Manager Starts the Deal ---
    deal_id = "DEAL-101"
    initial_data = {
        "customer_info": {"name": "Rahul Sharma", "phone": "999-888-777"},
        "vehicle_info": {"model": "Hyundai Creta", "color": "Black", "price": 1500000}
    }
    
    # Sales Manager creates it
    print(f"\n👤 [Sales Manager] creates deal {deal_id}")
    db.create_deal_entry({"deal_id": deal_id, "data": initial_data}, created_by_role="Sales Manager")

    # --- VERIFY VIEWS STEP 1 ---
    raw_doc = db.get_deal(deal_id)
    print_view("Sales Manager", rbac.filter_deal_data(raw_doc, "Sales Manager"))
    print_view("F&I Manager", rbac.filter_deal_data(raw_doc, "F&I Manager")) # Sees what exists so far

    # --- STEP 2: F&I Manager Adds Financial Data ---
    print(f"\n👤 [F&I Manager] adds loan details...")
    financial_data = {
        "bank": "HDFC",
        "loan_amount": 1000000,
        "interest_rate": "8.5%"
    }
    db.update_deal_section(deal_id, "financial_info", financial_data, updated_by_role="F&I Manager")

    # --- VERIFY VIEWS STEP 2 ---
    raw_doc = db.get_deal(deal_id)
    
    # Sales Manager should NOT see financial info (according to our rules)
    print_view("Sales Manager", rbac.filter_deal_data(raw_doc, "Sales Manager"))
    
    # F&I Manager sees it
    print_view("F&I Manager", rbac.filter_deal_data(raw_doc, "F&I Manager"))

    # --- STEP 3: Compliance Officer Reviews ---
    print(f"\n👤 [Compliance Officer] performs final audit...")
    compliance_data = {"kyc_verified": True, "risk_score": "Low"}
    db.update_deal_section(deal_id, "compliance_info", compliance_data, updated_by_role="Compliance Officer")

    raw_doc = db.get_deal(deal_id)
    # Compliance sees everything INCLUDING audit trail
    print_view("Compliance Officer", rbac.filter_deal_data(raw_doc, "Compliance Officer"))

if __name__ == "__main__":
    run_workflow()
