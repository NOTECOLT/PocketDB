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

def select_card(set_id: int, set_number: int) -> list[sqlite3.Row]:
    connection = sqlite3.connect(DATABASE_URL)
    connection.row_factory = sqlite3.Row
    with closing(connection.cursor()) as cursor:
        cards = cursor.execute( "SELECT * " \
                                "FROM " \
                                    "cards c, " \
                                    "card_sets cs " \
                                "WHERE " \
                                    "cs.set_id = ?" \
                                "AND cs.set_number = ?" \
                                "AND c.id = cs.card_id", [set_id, set_number])
        ret = cards.fetchall()
    connection.close()
    return ret