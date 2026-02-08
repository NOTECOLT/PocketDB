from app.config import IMAGES_URL
from app.models.ability import Ability
from app.models.attack import Attack

class Card:
    def __init__(self, name: str, card_id: int, set_id: int, set_number: int, set_code: str, set_name: str,
                 card_type: str, stage: int, hp: int,
                 pokemon_id: str, artist: str, weakness: str, retreat_cost: int, 
                 description: str, rarity: int, img_url: str):
        self.name = name
        self.card_id = card_id
        self.set_id = set_id
        self.set_number = set_number
        self.set_code = set_code
        self.set_name = set_name
        self.hp = hp
        self.card_type = card_type
        self.stage = stage

        if pokemon_id == None:
            self.pokemon_id = -1
        else:
            self.pokemon_id = pokemon_id
            
        self.artist = artist

        self.weakness = weakness

        self.retreat_cost = retreat_cost
        if description == None:
            self.description = ""
        else:
            self.description = description

        self.rarity = rarity
        self.attacks = []
        self.abilities = []
        self.img_url = IMAGES_URL + str(img_url)

    def get_json(self):
        """
        Generates a usable json object (dictionary from a card)
        """
        card_json = self.__dict__
        card_json["attacks"] = [attack.__dict__ for attack in self.attacks]
        card_json["abilities"] = [ability.__dict__ for ability in self.abilities]

        return card_json
    
    def set_attacks(self, attacks: list[Attack]):
        self.attacks = attacks
    
    def set_abilities(self, abilities: list[Ability]):
        self.abilities = abilities