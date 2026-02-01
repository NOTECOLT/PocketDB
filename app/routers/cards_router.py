from fastapi import APIRouter
import app.services.cards_service as cards_service

router = APIRouter(prefix="/cards")

@router.get("")
def get_all_thumbnails() -> list:
    """
    Retrieves a list of card objects
    """
    print("[CONTROLLER] Request Received: GET all Cards")
    thumbnails = cards_service.get_card_thumbnails()
    cards_json = []
    for card in thumbnails:
        cards_json.append(card.__dict__)

    return cards_json

# @router.get("/{set_id}")
# def get_cards_from_set(set_id: int) -> list:
#     """
#     Retrieves all card objects from a set
#     """
#     print("[CONTROLLER] Request Received: GET Cards in set " + str(set_id))
#     cards = cards_service.get_cards_from_set(set_id)
#     cards_json = []
#     for card in cards:
#         cards_json.append(card.__dict__)

#     return cards_json

@router.get("/{set_id}/{set_number}")
def get_card(set_id: int, set_number: int) -> list:
    """
    Retrieves one card object
    """
    print("[CONTROLLER] Request Received GET Card (" + str(set_id) + "#" + str(set_number) + ")")
    cards = cards_service.get_card(set_id, set_number)
    cards_json = []
    for card in cards:
        cards_json.append(card.get_json())

    return cards_json