from GoatCardPool import cardpool

legalCards = cardpool.getLegal()
limited = cardpool.getLimited()
semi = cardpool.getSemi()

class Decklist:
    def __init__(self, main, side):
        self.main = main
        self.side = side

    def checkLegal(self):
        main = self.main
        side = self.side
        errors = []
        totalMainCount = 0

        def isLegal(card):
            if card in legalCards:
                return True
            else:
                errors.append(card + " is not legal in Goat Format")
                return False
            
        def checkQuantity(card, count):
            if count > 1:
                if card in limited:
                    errors.append(card + " is restricted to 1, but " + str(count) + " copies are in your deck+side")
                elif count == 3:
                    if card in semi:
                        errors.append(card + " is restricted to 2, but 3 copies are in your deck+side")
        
        for card in main:
            mainCount = main[card]
            totalMainCount += mainCount
            if (isLegal(card)):
                count = mainCount + side.get(card, 0)
                checkQuantity(card, count)
        
        for card in side:
            if (isLegal(card)):
                checkQuantity(card, side[card])

        if (totalMainCount < 40):
            errors.append("Your main deck has less than 40 cards (only " + str(totalMainCount) + ")")

        return errors
    
    def quant(self, cardName):
        return self.main.get(cardName, 0)
    
    def determineDecktype(self):
        def has(cardName):
            return self.quant(cardName) > 0
        def hasany(cardNames):
            for cardName in cardNames:
                if has(cardName):
                    return True
            return False
        def hasall(cardNames):
            for cardName in cardNames:
                if not has(cardName):
                    return False
            return True
        def has3(cardName):
            return self.quant(cardName) == 3
        def has3all(cardNames):
            for cardName in cardNames:
                if not has3(cardName):
                    return False
            return True
        def has3any(cardNames):
            for cardName in cardNames:
                if has3(cardName):
                    return True
            return False
        def has2or3(cardName):
            return self.quant(cardName) > 1
        def hastotal(total, cardNames):
            sum = 0
            for cardName in cardNames:
                sum += self.quant(cardName)
                if sum >= total:
                    return True
            return False
        
        # check combo alt-win
        if has3all(["Royal Magical Library", "Convulsion of Nature", "Archfiend's Oath", "Giant Trunade"]):
            return "Library FTK"
        if hasall(["Cyber Jar", "Morphing Jar", "Card Destruction"]) and has3all(["Book of Moon", "The Shallow Grave", "Book of Taiyou"]) and not has("Dimension Fusion"):
            return "Empty Jar"
        if has3all(["Rescue Cat", "Last Will"]):
            return "Rescue Cat"
        if hasall(["Dark Magician of Chaos", "Toon Cannon Soldier", "Dimension Fusion", "Spell Economics"]):
            return "Economics OTK"
        if has3all(["Reasoning", "Monster Gate"]):
            if has2or3("Cyber-Stein"):
                return "Stein Gate"
            else:
                return "Reasoning Gate"
        if has3("Gyaku-Gire Panda") and hasall(["Just Desserts", "Ojama Trio"]):
            return "Panda Burn"
        if has3("Des Lacooda") and has("Gravity Bind"):
            return "PACMAN"
        if has3any(["Wave-Motion Cannon", "Nightmare Wheel"]) or has3all(["Skill Drain", "Just Desserts"]):
            return "Stall Burn"
        
        # check aggro/midrange
        if has3("Pyramid Turtle") and has("Book of Life"):
            return "Zombie Aggro"
        if has3("Gigantes") and hasany("Goblin Attack Force", "Berserk Gorilla", "D.D. Assailant"):
            return "Earth Aggro"
        if has2or3("Mystic Tomato") and has2or3("Shining Angel"):
            return "Chaos Recruiter"
        if has2or3("Necrovalley") and has3("Gravekeeper's Spy") and hasany("Gravekeeper's Assailant", "Gravekeeper's Spear Soldier", "Gravekeeper's Guard"):
            return "Gravekeepers"
        if has2or3("Reinforcement of the Army") and hasall(["Blade Knight", "Exiled Force"]) and not hasall("Thunder Dragon", "Magician of Faith", "Dekoichi the Battlechanted Locomotive"):
            if hastotal(4, ["Gravekeeper's Spy", "Magician of Faith", "Dekoichi the Battlechanted Locomotive", "Spirit Reaper"]):
                return "Warrior Midrange"
            else:
                return "Warrior Aggro"
        if hasall(["Return from the Different Dimension", "Chaos Sorcerer"]) and has3any(["Gravekeeper's Spy", "Dekoichi the Battlechanted Locomotive"]) and has2or3("Nobleman of Crossout"):
            return "Chaos Return"
        
        # check control
        if has3("Thunder Dragon") and has("Chaos Sorcerer"):
            if has3("Manju of the Ten Thousand Hands"):
                return "Ritual Chaos"
            elif has2or3("Metamorphosis") and has2or3("Scapegoat"):
                return "Chaos Control"
            else:
                return "Thunder Dragon Chaos"
        if hastotal(3, ["Zaborg the Thunder Monarch", "Mobius the Frost Monarch", "Thestalos the Firestorm Monarch"]) and hasany("Brain Control", "Soul Exchange"):
            return "Monarchs"
        if has2or3("Scapegoat") and hasall(["Metamorphosis", "Tsukuyomi"]):
            if has3("Shining Angel") and has ("Chaos Sorcerer"):
                return "Angel Chaos"
            else: 
                return "Goat Control"
        if has2or3("Tsukuyomi"):
            return "Flip Control"

        return "Other"

    def toDict(self):
        return {"main": self.main, "side": self.side}
    
    def __str__(self):
        deckStr = "Main:"
        for card in self.main:
            deckStr += "\n" + str(self.main[card]) + " " + card
        deckStr += "\n\nSide:"
        for card in self.side:
            deckStr += "\n" + str(self.side[card]) + " " + card
        return deckStr
    