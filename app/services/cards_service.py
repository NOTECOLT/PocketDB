from app.repositories.cards_repository import select_all_cards, select_card, select_cards_from_set

def get_cards() -> list:
    """
    Retrieves a list of cards from repository and returns card objects
    """
    return select_all_cards()

def get_cards_from_set(set_id) -> list:
    return select_cards_from_set(set_id)

def get_card(set_id: int, card_id: int) -> list:
    """
    Retrieves one card from repository and returns card object
    """
    
    return select_card(set_id, card_id)