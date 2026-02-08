import sqlite3
from contextlib import closing
from app.config import DATABASE_URL

SELECT_CARD_QUERY = """
SELECT 
    c.id card_id,
    c.name,
    c.stage,
    c.hp,
    c.pokemon_id,
    c.description,
    c.retreat_cost,
    c.img_url,
    c.artstyle,
    c.rarity, 
    cs.set_id,
    cs.set_number,
    s.code set_code,
    s.name set_name,
    t1.name type,
    t2.name weakness,
    a.name artist 
FROM 
    cards c,
    card_sets cs,
    sets s,
	types t1,
	types t2,
    artists a
WHERE 
    cs.set_id = ? 
AND cs.set_number = ? 
AND c.id = cs.card_id 
AND cs.set_id = s.id 
AND	IFNULL(c.type, -1) = t1.id 
AND IFNULL(c.weakness, -1) = t2.id
AND c.artist = a.id;
"""

SELECT_ALL_THUMBS_QUERY = """
SELECT 
    cs.set_id, 
    cs.set_number, 
    c.name, 
    c.img_url 
FROM 
    card_sets cs, 
    cards c 
WHERE 
    cs.card_id = c.id;
"""

def select_all_card_thumbnails() -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute(SELECT_ALL_THUMBS_QUERY)
        ret = cards.fetchall()
    connection.close()
    return ret

# def select_cards_from_set(set_id: int) -> list[sqlite3.Row]:
#     connection = sqlite3.connect(DATABASE_URL)
#     connection.row_factory = sqlite3.Row
#     with closing(connection.cursor()) as cursor:
#         cards = cursor.execute("select c.* FROM cards c WHERE c.set_id = ?", [set_id])
#         ret = cards.fetchall()
#     connection.close()
#     return ret

def select_card(set_id: int, set_number: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute(SELECT_CARD_QUERY, [set_id, set_number])
        ret = cards.fetchall()
    connection.close()
    return ret