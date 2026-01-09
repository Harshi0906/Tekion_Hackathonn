class RBACService:
    def __init__(self):
        # Define what fields/sections each role can SEE
        self.visibility_map = {
            "Customer": ["customer_info"], # Can only see their own basic info (simplified)
            "Sales Manager": ["customer_info", "vehicle_info"],
            "F&I Manager": ["customer_info", "vehicle_info", "financial_info"],
            "Compliance Officer": ["customer_info", "vehicle_info", "financial_info", "compliance_info", "audit_trail"]
        }

    def filter_deal_data(self, deal_document, user_role):
        """
        Returns a sanitized dictionary containing ONLY what the user_role is allowed to see.
        """
        if not deal_document:
            return None

        allowed_sections = self.visibility_map.get(user_role, [])
        sanitized_doc = {"deal_id": deal_document.get("deal_id"), "viewed_by": user_role}
        
        full_data = deal_document.get("data", {})
        
        # 1. Filter the 'data' object
        sanitized_data = {}
        for section in allowed_sections:
            if section in full_data:
                sanitized_data[section] = full_data[section]
        
        # 2. Special case for Audit Trail (only Compliance usually sees it)
        if "audit_trail" in allowed_sections:
            sanitized_doc["audit_trail"] = deal_document.get("audit_trail")

        sanitized_doc["visible_data"] = sanitized_data
        return sanitized_doc
