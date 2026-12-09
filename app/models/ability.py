class Ability:
    def __init__(self, id: int, name: str, description: str, is_hidden: int):
        self.id = id
        self.name = name
        self.description = description
        if is_hidden != None and int(is_hidden) == 1:
            self.is_hidden = True
        else:
            self.is_hidden = False

    def get_json(self):
        return self.__dict__