from sqlite3 import Cursor


def column_exists(cursor: Cursor, table_name: str, column_name: str):
    '''Checks if a column exists in a SQLite table.'''

    # Execute PRAGMA table_info(table_name)
    cursor.execute(f"PRAGMA table_info('{table_name}')")
    
    # Fetch all results
    columns_info = cursor.fetchall()
    
    # Extract just the column names into a Python list for easy checking
    column_names = [info[1] for info in columns_info] # info[1] is the 'name' column in PRAGMA results
    
    # Check if the desired column name is in the list (case-insensitive check might be needed)
    return column_name in column_names