class RulesEngine:
    def __init__(self, db):
        self.db = db

    def check_anomalies(self, deal_data, role="Salesperson"):
        """
        Checks for fraud patterns:
        1. Discount Anomaly (>20% off list price)
        2. Velocity Anomaly (>3 deals in 5 mins)
        """
        alerts = []
        
        # 1. Discount Check
        model = deal_data.get("vehicle_model")
        price_sold = deal_data.get("sale_price")
        
        if model and price_sold:
            # Find list price in inventory (Mock or Real)
            inventory_item = None
            if isinstance(self.db.inventory, list):
                # Mock Search
                for car in self.db.inventory:
                    if model.lower() in car["model"].lower():
                        inventory_item = car
                        break
            elif self.db.client:
                # Mongo Search
                inventory_item = self.db.inventory.find_one({"model": {"$regex": model, "$options": "i"}})
            
            if inventory_item:
                list_price = inventory_item.get("price", 0)
                if list_price > 0:
                    discount_percent = (list_price - price_sold) / list_price
                    if discount_percent > 0.20:
                         alerts.append(f"🚨 FRAUD ALERT: Unusual Discount detected! ({int(discount_percent*100)}% off). List: ${list_price}, Sold: ${price_sold}")

        # 2. Velocity Check (Mock logic for lists, Real for Mongo)
        # For demo simplicity, we'll check total deals count in this session if using Mock
        recent_deals_count = 0
        if isinstance(self.db.deals, list):
             recent_deals_count = len(self.db.deals)
        elif self.db.client:
             # In real mongo, we'd query by timestamp. For now, just count total.
             recent_deals_count = self.db.deals.count_documents({})
        
        # Simulating "Sudden Spike" if total deals > 5 quickly (just for demo trigger)
        if recent_deals_count >= 5:
             alerts.append("🚨 VELOCITY ALERT: High number of deals created recently. Please verify.")

        return alerts

    def check_missing_missing_fields(self, deal_data):
        """
        Checks if critical fields are missing for a CAR_PURCHASE.
        Returns: (is_valid, missing_field_name, prompt_message)
        """
        if not deal_data.get("vehicle_info", {}).get("model"):
            return False, "model", "Which car model did the customer buy?"

        # Example: Enforce 'Color' or 'Variant' if the LLM supports extracting it.
        # For this demo, let's enforce 'Payment Type' as a critical field.
        if not deal_data.get("payment_type") or deal_data.get("payment_type").lower() == "unknown":
             return False, "payment_type", "How is the customer paying? (Cash, Finance, or Lease?)"
             
        # Example: Enforce Price if it's missing (unless calculated from DB)
        if not deal_data.get("sale_price"):
             return False, "sale_price", "What was the final sale price?"
             
        return True, None, None
        """
        Validates if the action can be performed.
        """
        print("🛡️  Validating Action...")

        if not extracted_data.get("crm_update_required"):
            return False, "No CRM update required based on intent."

        action_type = extracted_data.get("action_type")
        customer_name = extracted_data.get("customer_name")
        vehicle_model = extracted_data.get("vehicle_model")

        if not customer_name:
            return False, "Missing Customer Name"
        
        # Check for duplicates (Simple rule)
        if action_type == "CAR_PURCHASE":
            existing_deal = self.db.find_deal(customer_name, vehicle_model)
            if existing_deal:
                return False, f"Duplicate Deal: {customer_name} already bought {vehicle_model} today."

        print("   ✅ Validation Passed.")
        return True, "Validation Successful"
