from app.config import IMAGES_URL
from app.models.ability import Ability

class Form:
    def __init__(self, id: int, species_id: int, name: str, img_url: str, form_type: int, type1: int, type2: int,
                 hp: int, attack: int, defense: int, sp_attack: int, sp_defense: int, speed: int, abilities: list[Ability],
                 moveset_id: int, regulations: list[int]):  
        self.id = id
        self.species_id = species_id
        self.name = name
        self.img_url = IMAGES_URL + str(img_url)
        self.form_type = form_type
        self.type1 = type1
        self.type2 = type2
        self.hp = hp
        self.attack = attack
        self.defense = defense
        self.sp_attack = sp_attack
        self.sp_defense = sp_defense
        self.speed = speed
        self.abilities = abilities
        self.moveset_id = moveset_id
        self.regulations = regulations

    def get_json(self):
        """
        Generates a usable json object (dictionary from a form)
        """
        form_json = self.__dict__
        form_json["abilities"] = [ability.get_json() for ability in self.abilities]

        return form_json