import json

def getLegal():
    return getJson("legalGoatList.json")
    
def getLimited():
    return getJson("limited.json")

def getSemi():
    return getJson("semi.json")

def getJson(file):
    pathPlusFile = "./GoatCardPool/" + file
    with open(pathPlusFile) as f:
        return json.load(f)