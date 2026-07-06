import urllib.request
import json

banks = [
    "Bank AL Habib",
    "Faysal Bank",
    "Askari Bank",
    "Easypaisa",
    "UBL Bank",
    "Meezan Bank",
    "Allied Bank"
]

for b in banks:
    url = f"https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(b + ' logo filetype:png')}&utf8=&format=json"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla'})
    data = json.loads(urllib.request.urlopen(req).read().decode('utf-8'))
    print(f"--- {b} ---")
    for res in data['query']['search']:
        print(res['title'])

