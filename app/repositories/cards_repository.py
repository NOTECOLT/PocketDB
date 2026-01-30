import sqlite3
from contextlib import closing
from app.config import DATABASE_URL

# def select_all_cards() -> list[sqlite3.Row]:
#     connection = sqlite3.connect(DATABASE_URL)
#     connection.row_factory = sqlite3.Row
#     with closing(connection.cursor()) as cursor:
#         cards = cursor.execute("SELECT c.* FROM cards c")
#         ret = cards.fetchall()
#     connection.close()
#     return ret

def select_all_card_thumbnails() -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute( "SELECT cs.set_id, cs.set_number, c.name, c.img_url " \
                                "FROM card_sets cs, cards c " \
                                "WHERE cs.card_id = c.id")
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

def select_card(card_id: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute("SELECT * FROM cards as c WHERE c.id = ?", [card_id])
        ret = cards.fetchall()
    connection.close()
    return ret