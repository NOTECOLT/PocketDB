from app.config import IMAGES_URL

class CardThumbnail:
    def __init__(self, name: str, set_id: int, set_number: int, img_url: str):
        self.name = name
        self.set_id_number = str(set_id) + "#" + str(set_number)
        self.set_id = set_id
        self.set_number = set_number
        self.img_url = IMAGES_URL + str(img_url)