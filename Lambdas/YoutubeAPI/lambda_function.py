import json
import requests
import boto3

ytAPIkey = "AIzaSyDYBEr3kr_IMWbmCvFcewhaR4SS2LhdQSk"
ytChannelId = "UCAwtbCBGU2XNr1dbCp8zYfA"
ytMax = 50

bucketName = "goatduels.com"
fileName = "youtubevids.json"

# defining this specific function so that it works on AWS Lambda
def lambda_handler(event, context):
    resp = requests.get("https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId="+ytChannelId+"&order=date&maxResults="+str(ytMax)+"&type=video&key="+ytAPIkey)
    vids = resp.json()["items"][:6]
    
    def getData(item):
        return {"id": item['id']['videoId'], "title": item['snippet']['title']}
    
    formattedVids = json.dumps(list(map(getData, vids))).replace("&#39;", "'")
    fVidsStr = formattedVids.encode("utf-8")
    
    s3 = boto3.resource("s3")
    s3.Bucket(bucketName).put_object(Key=fileName, Body=fVidsStr)

    return {
        'statusCode': 200
    }