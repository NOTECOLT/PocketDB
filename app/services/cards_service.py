import sqlite3
from app.models.ability import Ability
from app.models.attack import Attack
import app.repositories.cards_repository as cards_repo
import app.repositories.attacks_repository as attacks_repo
import app.repositories.abilities_repository as abilities_repo
from app.models.card import Card
from app.models.card_thumbnail import CardThumbnail

def row_to_attack(row: sqlite3.Row) -> Attack:
    """
    Converts sqlite3.Row to an Attack Object
    """
    attack = Attack(name=row["name"], cost=row["cost"], damage=row["damage"], effect=row["effect"])
    return attack

def row_to_ability(row: sqlite3.Row) -> Ability:
    """
    Converts sqlite3.Row to an Ability Object
    """
    ability = Ability(name=row["name"], effect=row["effect"])
    return ability

def row_to_card(row: sqlite3.Row) -> Card:
    """
    Converts sqlite3.Row to a Card Object.
    """
    card = Card(name=row["name"], card_id=row["card_id"], set_id=row["set_id"], set_number=row["set_number"],
                set_code=row["set_code"], set_name=row["set_name"], hp=row["hp"],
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
    cards = [*map(row_to_card_thumbnail, card_rows)]
    return cards

def get_card(set_id: int, set_number: int) -> list:
    """
    Retrieves one card from repository and returns card object
    """
    
    card_rows = cards_repo.select_card(set_id, set_number)
    cards = [*map(row_to_card, card_rows)]
    for card in cards:
        attack_rows = attacks_repo.select_attacks(card_id=card.card_id)
        attacks = map(row_to_attack, attack_rows)
        card.set_attacks(attacks)

        ability_rows = abilities_repo.select_abilities(card_id=card.card_id)
        abilities = map(row_to_ability, ability_rows)
        card.set_abilities(abilities)
    return cards