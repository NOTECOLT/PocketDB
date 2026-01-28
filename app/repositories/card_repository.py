import sqlite3
from contextlib import closing
from app.config import DATABASE_URL

def select_all_cards() -> list:
    connection = sqlite3.connect(DATABASE_URL)
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute("SELECT c.* FROM cards as c")
        ret = cards.fetchall()
    connection.close()
    return ret

def select_cards_from_set(set_id: int) -> list:
    connection = sqlite3.connect(DATABASE_URL)
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute("select c.* FROM cards as c WHERE c.set_id = ?", [set_id])
        ret = cards.fetchall()
    connection.close()
    return ret

def select_card(set_id: int, card_id: int) -> list:
    connection = sqlite3.connect(DATABASE_URL)
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute("SELECT * FROM cards as c WHERE c.set_id = ? AND c.id = ?", [set_id, card_id])
        ret = cards.fetchall()
    connection.close()
    return ret