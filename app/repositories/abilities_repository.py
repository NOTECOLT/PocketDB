# import sqlite3
# from contextlib import closing
# from app.config import DATABASE_URL

# SELECT_ABILITY_QUERY = """
# SELECT 
# 	a.name,
# 	a.effect 
# from
# 	abilities a,
# 	card_abilities ca 
# WHERE
#     ca.card_id = ? 
# AND ca.ability_id = a.id;
# """

# def select_abilities(card_id: int) -> list[sqlite3.Row]:
#     connection = sqlite3.connect(DATABASE_URL)
#     connection.row_factory = sqlite3.Row
#     with closing(connection.cursor()) as cursor:
#         cards = cursor.execute(SELECT_ABILITY_QUERY, [card_id])
#         ret = cards.fetchall()
#     connection.close()
#     return ret