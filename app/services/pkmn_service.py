import sqlite3
# from app.models.ability import Ability
# from app.models.attack import Attack
import app.repositories.form_repository as forms_repo
# import app.repositories.attacks_repository as attacks_repo
# import app.repositories.abilities_repository as abilities_repo
from app.models.form import Form
from app.models.form_thumbnail import FormThumbnail

# def row_to_attack(row: sqlite3.Row) -> Attack:
#     """
#     Converts sqlite3.Row to an Attack Object
#     """
#     attack = Attack(name=row["name"], cost=row["cost"], damage=row["damage"], effect=row["effect"])
#     return attack

# def row_to_ability(row: sqlite3.Row) -> Ability:
#     """
#     Converts sqlite3.Row to an Ability Object
#     """
#     ability = Ability(name=row["name"], effect=row["effect"])
#     return ability

def row_to_form(row: sqlite3.Row) -> Form:
    """
    Converts sqlite3.Row to a Card Object.
    """
    form = Form(id=row["id"], species_id=row["species_id"], name=row["name"], img_url=row["img_url"], 
                form_type=row["form_type"], type1=row["type1"], type2=row["type2"],
                hp=row["hp"],attack=row["attack"],defense=row["defense"],sp_attack=row["sp_attack"],
                sp_defense=row["sp_defense"],speed=row["speed"])
    return form

def row_to_form_thumbnail(row: sqlite3.Row) -> Form:
    """
    Converts sqlite3.Row to a Card Object. This makes it easier to 
    """
    thumbnail = FormThumbnail(id=row["id"], species_id = row["species_id"], name=row["name"], img_url=row["img_url"])
    return thumbnail




def get_form_thumbnails() -> list[Form]:
    """
    Retrieves a list of cards from repository and returns card thumbnails
    """
    
    pkmn_rows = forms_repo.select_all_form_thumbnails()
    pkmns = [*map(row_to_form_thumbnail, pkmn_rows)]
    return pkmns

def get_form(id: int) -> list:
    """
    Retrieves one card from repository and returns card object
    """
    
    form_rows = forms_repo.select_form(id)
    forms = [*map(row_to_form, form_rows)]
    # for card in cards:
    #     attack_rows = attacks_repo.select_attacks(card_id=card.card_id)
    #     attacks = map(row_to_attack, attack_rows)
    #     card.set_attacks(attacks)

    #     ability_rows = abilities_repo.select_abilities(card_id=card.card_id)
    #     abilities = map(row_to_ability, ability_rows)
    #     card.set_abilities(abilities)
    return forms