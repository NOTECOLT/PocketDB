import sqlite3
from contextlib import closing
from app.config import DATABASE_URL
from app.utils import column_exists

SELECT_SPECIES_QUERY = """
SELECT 
    s.id,
    s.name
FROM 
    species s
WHERE
    id=?;
"""

def select_species(id: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        species = cursor.execute(SELECT_SPECIES_QUERY, [id])
        ret = species.fetchall()
    connection.close()
    return ret