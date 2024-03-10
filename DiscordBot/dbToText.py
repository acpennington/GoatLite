from playwright.sync_api import sync_playwright
from Decklist import Decklist

def main(url):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        my_page = browser.new_page()

        try:
            my_page.goto(url)
            my_page.wait_for_selector('div[id="deck_card1"]')
            maindeck = my_page.locator(".deck_card").all()
            sidedeck = my_page.locator(".side_card").all()
            decklist = Decklist(grabCards(maindeck), grabCards(sidedeck))
            browser.close()
        except:
            print("There was an error in loading the DuelingBook page. Perhaps it's down right now.")
        else:
            print(decklist)

            deckErrors = decklist.checkLegal()
            if len(deckErrors) == 0:
                print("This is a legal Goat Format deck")
            else:
                print(deckErrors)

            print(decklist.determineDecktype())


def grabCards(deckSection):
    cardList = {}

    for card in deckSection:
        cardName = card.locator(".name_txt").text_content()
        cardList[cardName] = cardList.get(cardName, 0) + 1

    return cardList