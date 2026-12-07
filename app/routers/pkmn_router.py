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

@router.get("/{pkmn_id}")
def get_pkmn(pkmn_id: int) -> list:
    """
    Retrieves one pkmn object
    """
    print("[CONTROLLER] Request Received GET PKMN (" + str(pkmn_id) + ")")
    forms = pkmn_service.get_form(pkmn_id)
    form_json = []
    for form in forms:
        form_json.append(form.get_json())

    return form_json