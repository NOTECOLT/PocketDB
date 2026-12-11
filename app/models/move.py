class Move:
    def __init__(self, id: int, name: str, type: int, category: int, pp: int, power: int, accuracy: int, description: str):
        self.id = id
        self.name = name
        self.type = type
        self.category = category
        self.pp = pp
        self.power = power
        self.accuracy = accuracy
        self.description = description

    def get_json(self):
        return self.__dict__