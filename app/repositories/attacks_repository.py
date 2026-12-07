# import sqlite3
# from contextlib import closing
# from app.config import DATABASE_URL

# SELECT_ATTACK_QUERY = """
# SELECT 
# 	a.name,
# 	a.cost,
# 	a.damage,
# 	a.effect 
# from
# 	attacks a,
# 	card_attacks ca 
# WHERE
#     ca.card_id = ? 
# AND ca.attack_id = a.id;
# """

# def select_attacks(card_id: int) -> list[sqlite3.Row]:
#     connection = sqlite3.connect(DATABASE_URL)
#     connection.row_factory = sqlite3.Row
#     with closing(connection.cursor()) as cursor:
#         cards = cursor.execute(SELECT_ATTACK_QUERY, [card_id])
#         ret = cards.fetchall()
#     connection.close()
#     return ret