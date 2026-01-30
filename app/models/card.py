from app.config import IMAGES_URL

class Card:
    def __init__(self, name: str, card_id: int, card_type: int, stage: int, 
                 pokemon_id: int, artist: int, weakness: int, retreat_cost: int, 
                 description: str, rarity: int, img_url: str):
        self.name = name
        self.card_id = card_id
        self.card_type = card_type
        self.stage = stage
        self.pokemon_id =pokemon_id
        self.artist = artist
        self.weakness = weakness
        self.retreat_cost = retreat_cost
        self.description = description
        self.rarity = rarity
        self.img_url = IMAGES_URL + str(img_url)