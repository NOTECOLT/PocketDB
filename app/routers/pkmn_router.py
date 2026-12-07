from fastapi import APIRouter
import app.services.pkmn_service as pkmn_service

router = APIRouter(prefix="/all")

@router.get("")
def get_all_pkmn() -> list:
    """
    Retrieves a list of pkmn objects
    """
    print("[CONTROLLER] Request Received: GET all Form Thumbnails")
    thumbnails = pkmn_service.get_form_thumbnails()
    forms_json = []
    for form in thumbnails:
        forms_json.append(form.__dict__)

    return forms_json

@router.get("/{species_id}")
def get_pkmn(species_id: int) -> list:
    """
    Retrieves one pkmn object
    """
    print("[CONTROLLER] Request Received GET PKMN (" + str(species_id) + ")")
    pkmns = pkmn_service.get_species(species_id)
    pkmn_json = []
    for pkmn in pkmns:
        

        pkmn_json.append(pkmn.get_json())
    print(pkmn_json)
    return pkmn_json