from app.models.form import Form
from app.models.moveset import Moveset

class Species:
    def __init__(self, id: int, name: str):  
        self.id = id
        self.name = name

    def get_json(self):
        """
        Generates a usable json object (dictionary from a species)
        """
        species_json = self.__dict__
        species_json["forms"] = [form.get_json() for form in self.forms]
        species_json["movesets"] = [moveset.get_json() for moveset in self.movesets]

        return species_json
    
    def set_forms(self, forms: list[Form]):
        self.forms = forms

    def set_movesets(self, movesets: list[Moveset]):
        self.movesets = movesets