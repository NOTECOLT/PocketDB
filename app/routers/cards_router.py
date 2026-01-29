from fastapi import APIRouter
import app.services.cards_service as cards_service
import json

router = APIRouter(prefix="/cards")

@router.get("/")
def get_cards() -> list:
    """
    Retrieves a list of card objects
    """
    print("[CONTROLLER] Request Received: GET all Cards")
    cards = cards_service.get_cards()
    cards_json = []
    for card in cards:
        cards_json.append(card.__dict__)

    return cards_json

@router.get("/{set_id}")
def get_cards_from_set(set_id: int) -> list:
    """
    Retrieves all card objects from a set
    """
    print("[CONTROLLER] Request Received: GET Cards in set " + str(set_id))
    cards = cards_service.get_cards_from_set(set_id)
    cards_json = []
    for card in cards:
        cards_json.append(card.__dict__)

    return cards_json

@router.get("/{set_id}/{card_id}")
def get_card(set_id: int, card_id: int) -> list:
    """
    Retrieves one card object
    """
    print("[CONTROLLER] Request Received GET Card (" + str(set_id) + ", " + str(card_id) + ")")
    cards = cards_service.get_card(set_id, card_id)
    cards_json = []
    for card in cards:
        cards_json.append(card.__dict__)

    return cards_json