import sqlite3

def create_empty_database(database_name):
    try:
        conn = sqlite3.connect(database_name)
        print("SQLite database created successfully")
        print(conn)
    except sqlite3.Error as e:
        print(f"Error connecting to SQLite database: {e}")
    finally:
        if conn:
            conn.close()
if __name__ == "__main__":
    database_name = "localSpeaqDb.db"
    create_empty_database(database_name)