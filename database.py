import sqlite3
import json
from datetime import datetime

class Database:
    def __init__(self, db_file="crm.db"):
        self.db_file = db_file
        self.init_db()

    def get_connection(self):
        return sqlite3.connect(self.db_file)

    def init_db(self):
        """Initializes the database tables."""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        # Customers Table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS customers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                phone TEXT,
                email TEXT
            )
        ''')

        # Deals Table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS deals (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                customer_id INTEGER,
                customer_name TEXT,
                vehicle_model TEXT,
                payment_type TEXT,
                status TEXT,
                date TEXT,
                FOREIGN KEY (customer_id) REFERENCES customers (id)
            )
        ''')

        # Audit Log Table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS audit_log (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                message TEXT,
                timestamp TEXT
            )
        ''')
        
        # Seed initial data if empty
        cursor.execute('SELECT count(*) FROM customers')
        if cursor.fetchone()[0] == 0:
            cursor.execute('INSERT INTO customers (name, phone, email) VALUES (?, ?, ?)', 
                           ("Rahul Sharma", "9876543210", "rahul@example.com"))
            print("🌱 Seeded initial customer data.")

        conn.commit()
        conn.close()

    def find_customer_by_name(self, name):
        """Finds a customer by name (case-insensitive partial match)."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT id, name, phone, email FROM customers WHERE name LIKE ?", (f"%{name}%",))
        row = cursor.fetchone()
        conn.close()
        
        if row:
            return {"id": row[0], "name": row[1], "phone": row[2], "email": row[3]}
        return None

    def find_deal(self, customer_name, vehicle_model):
        """Checks if a deal already exists for this customer and vehicle."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM deals WHERE customer_name = ? AND vehicle_model = ?", (customer_name, vehicle_model))
        row = cursor.fetchone()
        conn.close()
        
        if row:
            return {"id": row[0], "customer_name": row[2], "vehicle_model": row[3]}
        return None

    def create_customer(self, name):
        """Creates a new customer."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute("INSERT INTO customers (name, phone, email) VALUES (?, ?, ?)", (name, "", ""))
        new_id = cursor.lastrowid
        conn.commit()
        conn.close()
        return {"id": new_id, "name": name, "phone": "", "email": ""}

    def create_deal(self, deal_data):
        """Creates a new deal."""
        conn = self.get_connection()
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO deals (customer_id, customer_name, vehicle_model, payment_type, status, date)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (
            deal_data["customer_id"],
            deal_data["customer_name"],
            deal_data["vehicle_model"],
            deal_data.get("payment_type"),
            deal_data["status"],
            deal_data["date"]
        ))
        conn.commit()
        conn.close()
        return deal_data

    def log_action(self, message):
        """Adds an entry to the audit log."""
        conn = self.get_connection()
        cursor = conn.cursor()
        timestamp = datetime.now().isoformat()
        cursor.execute("INSERT INTO audit_log (message, timestamp) VALUES (?, ?)", (message, timestamp))
        conn.commit()
        conn.close()

    def print_db_state(self):
        """Helper to visualize DB state."""
        conn = self.get_connection()
        cursor = conn.cursor()
        
        print("-" * 30)
        print("📊 CURRENT DB STATE (SQLite)")
        
        cursor.execute("SELECT count(*) FROM customers")
        print(f"Customers: {cursor.fetchone()[0]}")
        
        cursor.execute("SELECT count(*) FROM deals")
        print(f"Deals: {cursor.fetchone()[0]}")
        
        print("Recent Logs:")
        cursor.execute("SELECT message FROM audit_log ORDER BY id DESC LIMIT 3")
        for row in cursor.fetchall():
            print(f" - {row[0]}")
        print("-" * 30)
        conn.close()

# For backward compatibility if needed, alias MockDatabase to Database
MockDatabase = Database
