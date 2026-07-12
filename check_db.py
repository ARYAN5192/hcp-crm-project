import sqlite3

# Connect directly to the local database file
conn = sqlite3.connect("crm.db")
cursor = conn.cursor()

try:
    # Fetch all logs saved by your application
    cursor.execute("SELECT * FROM hcp_interactions;")
    rows = cursor.fetchall()
    
    print("\n--- DATABASE INTERACTION LOG RECORDS ---")
    if not rows:
        print("The database table is healthy but currently empty. Try submitting a form!")
    for row in rows:
        print(row)
    print("----------------------------------------\n")
    
except sqlite3.OperationalError:
    print("⚠️ Could not find the hcp_interactions table yet. Make sure your backend server has started up at least once.")

conn.close()