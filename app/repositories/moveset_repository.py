import sqlite3
from contextlib import closing
from app.config import DATABASE_URL

SELECT_MOVESETS_QUERY = """
SELECT 
	ms.moveset_id,
    m.id,
    m.name,
    m.type,
    m.category,
    m.pp,
    m.power,
    m.accuracy,
    m.description
FROM
    movesets ms
LEFT JOIN moves m
    ON ms.move_id = m.id
WHERE
    ms.moveset_id=?;
"""

def select_moveset(moveset_id: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        moves = cursor.execute(SELECT_MOVESETS_QUERY, [moveset_id])
        ret = moves.fetchall()
    connection.close()
    return ret