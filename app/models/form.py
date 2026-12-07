from app.config import IMAGES_URL
# from app.models.ability import Ability
# from app.models.attack import Attack

class Form:
    def __init__(self, id: int, species_id: int, name: str, img_url: str, form_type: int, type1: int, type2: int,
                 hp: int, attack: int, defense: int, sp_attack: int, sp_defense: int, speed: int):  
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

        # if pokemon_id == None:
        #     self.pokemon_id = -1
        # else:
        #     self.pokemon_id = pokemon_id
            
        # self.artist = artist

        # self.weakness = weakness

        # self.retreat_cost = retreat_cost
        # if description == None:
        #     self.description = ""
        # else:
        #     self.description = description

        # self.rarity = rarity
        # self.attacks = []
        # self.abilities = []
        # self.img_url = IMAGES_URL + str(img_url)

    def get_json(self):
        """
        Generates a usable json object (dictionary from a form)
        """
        form_json = self.__dict__
        # form_json["attacks"] = [attack.__dict__ for attack in self.attacks]
        # form_json["abilities"] = [ability.__dict__ for ability in self.abilities]

        return form_json
    
    # def set_attacks(self, attacks: list[Attack]):
    #     self.attacks = attacks
    
    # def set_abilities(self, abilities: list[Ability]):
    #     self.abilities = abilities