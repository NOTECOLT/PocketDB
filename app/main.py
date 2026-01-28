from fastapi import FastAPI

app = FastAPI()

cards_db = [
    {"id": 0, "set": 0, "name": "Bulbasaur"},
    {"id": 1, "set": 0, "name": "Ivysaur"}
    ]

@app.get("/")
def root():
    return {"status": "ok"}

@app.get("/cards")
def get_cards():
    return cards_db

@app.get("/cards/{card_id}")
def get_card(card_id: int):
    cards = [card for card in cards_db if card["id"] == int(card_id)]
    return cards