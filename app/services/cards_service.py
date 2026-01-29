import sqlite3
from app.repositories.cards_repository import select_all_cards, select_card, select_cards_from_set
from app.models.card import Card

def card_row_to_card(row: sqlite3.Row) -> Card:
    """
    Converts sqlite3.Row to a Card Object. This makes it easier to 
    """
    card = Card(name=row["name"], set_id=row["set_id"], card_id=row["id"],
                card_type=row["type"], stage=row["stage"], artist=row["artist"],
                weakness=row["weakness"], description=row["description"], rarity=row["rarity"],
                dex=row["dex"], img_url=row["img_url"])
    return card

def get_cards() -> list[Card]:
    """
    Retrieves a list of cards from repository and returns card objects
    """
    
    card_rows = select_all_cards()
    cards = map(card_row_to_card, card_rows)
    return cards
    
    

def get_cards_from_set(set_id) -> list:
    """
    Retrieves a list of cards with a given set from repository and returns card objects
    """
    card_rows = select_cards_from_set(set_id)
    cards = map(card_row_to_card, card_rows)
    return cards

def get_card(set_id: int, card_id: int) -> list:
    """
    Retrieves one card from repository and returns card object
    """
    
    card_rows = select_card(set_id, card_id)
    cards = map(card_row_to_card, card_rows)
    return cards