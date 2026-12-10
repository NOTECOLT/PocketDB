from app.models.move import Move

class Moveset:
    def __init__(self, id: int, moves: list[Move]):
        self.id = id
        self.moves = moves

    def get_json(self):
        """
        Generates a usable json object (dictionary from a moveset)
        """
        moveset_json = self.__dict__
        moveset_json["moves"] = [move.get_json() for move in self.moves]

        return moveset_json