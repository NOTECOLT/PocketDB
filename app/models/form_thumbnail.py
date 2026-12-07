from app.config import IMAGES_URL

class FormThumbnail:
    def __init__(self, name: str, id: int, species_id: int, img_url: str):
        self.name = name
        self.id = id
        self.species_id = species_id
        self.img_url = IMAGES_URL + str(img_url)

        self.form_species_id = str(id) + "#" + str(species_id)