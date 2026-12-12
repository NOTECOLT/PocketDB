import sqlite3
import json
from app.models.ability import Ability
from app.models.move import Move
from app.models.moveset import Moveset
import app.repositories.species_repository as species_repo
import app.repositories.form_repository as forms_repo
import app.repositories.moveset_repository as moveset_repo
from app.models.species import Species;
from app.models.form import Form
from app.models.form_thumbnail import FormThumbnail

def row_to_move(row: sqlite3.Row) -> Move:
    """
    Converts sqlite3.Row to an Move Object
    """
    move = Move(id=row["id"], name=row["name"], type=row["type"], category=row["category"], 
                  pp=row["pp"], power=row["power"], accuracy=row["accuracy"], description=row["description"])
    return move

def json_to_ability(row: dict) -> Ability:
    """
    Converts dict to an Ability Object.
    """
    ability = Ability(id=row["id"], name=row["name"], description=row["description"], is_hidden=row["is_hidden"])
    return ability

def row_to_species(row: sqlite3.Row) -> Species:
    """
    Converts sqlite3.Row to a Species Object.
    """
    form = Species(id=row["id"], name=row["name"])
    return form

def row_to_form(row: sqlite3.Row) -> Form:
    """
    Converts sqlite3.Row to a Form Object.
    """

    abilities_json = json.loads(row["abilities"] or "[]")
    abilities = sorted([*map(json_to_ability, abilities_json)], key=lambda ability: ability.is_hidden)
    regulations_json = json.loads(row["regulations"] or "[]")

    form = Form(id=row["id"], species_id=row["species_id"], name=row["name"], img_url=row["img_url"], 
                form_type=row["form_type"], type1=row["type1"], type2=row["type2"],
                hp=row["hp"],attack=row["attack"],defense=row["defense"],sp_attack=row["sp_attack"],
                sp_defense=row["sp_defense"],speed=row["speed"], abilities=abilities, moveset_id=row["moveset_id"], regulations=regulations_json)
    
    return form

def row_to_form_thumbnail(row: sqlite3.Row) -> Form:
    """
    Converts sqlite3.Row to a Form Thumbnail Object. 
    """
    thumbnail = FormThumbnail(id=row["id"], species_id = row["species_id"], name=row["name"], img_url=row["img_url"])
    return thumbnail




def get_form_thumbnails() -> list[Form]:
    """
    Retrieves a list of cards from repository and returns form thumbnails
    """
    
    pkmn_rows = forms_repo.select_all_form_thumbnails()
    pkmns = [*map(row_to_form_thumbnail, pkmn_rows)]
    return pkmns

def get_species(species_id: int) -> list:
    """
    Retrieves one species with all forms from repository and returns species object

    Uses 3 separate queries, 1 for the initial species, another for the forms & abilities, 1 for the movies
    """

    species_rows = species_repo.select_species(species_id)
    speciess = [*map(row_to_species, species_rows)]

    for species in speciess:
        form_rows = forms_repo.select_forms(species.id)
        forms = [*map(row_to_form, form_rows)]
        species.set_forms(forms)

        # add all movesets
        movesets = []
        moveset_ids = []
        for form in forms:
            if form.moveset_id not in moveset_ids:
                moveset_row = moveset_repo.select_moveset(form.moveset_id)
                moveset = Moveset(id=form.moveset_id, moves=[*map(row_to_move, moveset_row)])

                moveset_ids.append(form.moveset_id)
                movesets.append(moveset)
        species.set_movesets(movesets)

    return speciess