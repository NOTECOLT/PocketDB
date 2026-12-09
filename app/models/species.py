from app.models.form import Form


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

        return species_json
    
    def set_forms(self, forms: list[Form]):
        self.forms = forms