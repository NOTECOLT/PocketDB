from fastapi import APIRouter

router = APIRouter(prefix="/cards")

cards_db = [
    {"id": 0, "set": 0, "name": "Bulbasaur"},
    {"id": 1, "set": 0, "name": "Ivysaur"}
    ]

@router.get("/")
def get_cards():
    return cards_db

@router.get("/{card_id}")
def get_card(card_id: int):
    cards = [card for card in cards_db if card["id"] == int(card_id)]
    return cards