from fastapi import APIRouter
import app.services.cards_service as cards_service
from fastapi.responses import FileResponse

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
    return FileResponse("private/index.html")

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

# @router.get("/{card_id}")
# def get_card(card_id: int) -> list:
#     """
#     Retrieves one card object
#     """
#     print("[CONTROLLER] Request Received GET Card (" + str(card_id) + ")")
#     cards = cards_service.get_card(card_id)
#     cards_json = []
#     for card in cards:
#         cards_json.append(card.__dict__)

#     return cards_json