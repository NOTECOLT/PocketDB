from app.config import IMAGES_URL

class Card:
    def __init__(self, name: str, set_id: int, card_id: int, card_type: int, stage: int, dex: int, artist: int, weakness: int, description: str, rarity: int, img_url: str):
        self.name = name
        self.set_id = set_id
        self.card_id = card_id
        self.card_type = card_type
        self.stage = stage
        self.dex =dex
        self.artist = artist
        self.weakness = weakness
        self.description = description
        self.rarity = rarity
        self.img_url = IMAGES_URL + str(img_url)