import json
import requests

# defining this specific function so that it works on AWS Lambda
def lambda_handler(event, context):
    ytAPIkey = "AIzaSyDYBEr3kr_IMWbmCvFcewhaR4SS2LhdQSk"
    ytChannelId = "UCAwtbCBGU2XNr1dbCp8zYfA"
    
    resp = requests.get("https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId="+ytChannelId+"&order=date&maxResults=6&key="+ytAPIkey)
    vids = resp.json()
    
    def getData(item):
        return {"id": item['id']['videoId'], "title": item['snippet']['title']}
    
    formattedVids = list(map(getData, vids["items"]))

    return {
        'statusCode': 200,
        'body': formattedVids
    }