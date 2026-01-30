import sqlite3
import app.repositories.cards_repository as cards_repo
from app.models.card import Card
from app.models.card_thumbnail import CardThumbnail

def row_to_card(row: sqlite3.Row) -> Card:
    """
    Converts sqlite3.Row to a Card Object. This makes it easier to 
    """
    card = Card(name=row["name"], card_id=row["id"],
                card_type=row["type"], stage=row["stage"], artist=row["artist"],
                weakness=row["weakness"], description=row["description"], rarity=row["rarity"],
                retreat_cost=row["retreat_cost"], pokemon_id=row["pokemon_id"], img_url=row["img_url"])
    return card

def row_to_card_thumbnail(row: sqlite3.Row) -> Card:
    """
    Converts sqlite3.Row to a Card Object. This makes it easier to 
    """
    thumbnail = CardThumbnail(name=row["name"], set_id=row["set_id"], set_number = row["set_number"], img_url=row["img_url"])
    return thumbnail

def get_card_thumbnails() -> list[Card]:
    """
    Retrieves a list of cards from repository and returns card thumbnails
    """
    
    card_rows = cards_repo.select_all_card_thumbnails()
    cards = map(row_to_card_thumbnail, card_rows)
    return cards
    
    

# def get_cards_from_set(set_id) -> list:
#     """
#     Retrieves a list of cards with a given set from repository and returns card objects
#     """
#     card_rows = select_cards_from_set(set_id)
#     cards = map(row_to_card, card_rows)
#     return cards

# def get_card(card_id: int) -> list:
#     """
#     Retrieves one card from repository and returns card object
#     """
    
#     card_rows = select_card(card_id)
#     cards = map(row_to_card, card_rows)
#     return cards