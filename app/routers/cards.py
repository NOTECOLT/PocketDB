from fastapi import APIRouter
import sqlite3

router = APIRouter(prefix="/cards")

pocketdb_file = r"C:\\Users\\d27th\\Documents\\Web Dev\\PocketDB\\database\\pocketdb.db"

@router.get("/")
def get_cards():
    connection = sqlite3.connect(pocketdb_file)
    cursor = connection.cursor()
    cards = cursor.execute("SELECT * FROM cards")
    return cards.fetchall()

@router.get("/{card_id}")
def get_card(card_id: int):
    connection = sqlite3.connect(pocketdb_file)
    cursor = connection.cursor()
    cards = cursor.execute("SELECT * FROM cards WHERE id =" + str(card_id))
    return cards.fetchall()