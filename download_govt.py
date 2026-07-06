import urllib.request
import json
import os
import ssl

def get_wiki_image_url(filename):
    api_url = f"https://en.wikipedia.org/w/api.php?action=query&titles=File:{filename}&prop=imageinfo&iiprop=url&format=json"
    req = urllib.request.Request(api_url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req) as response:
        data = json.loads(response.read())
        pages = data['query']['pages']
        for page_id in pages:
            if 'imageinfo' in pages[page_id]:
                return pages[page_id]['imageinfo'][0]['url']
    return None

files = {
    'govt_punjab.svg': 'Coat_of_arms_of_Punjab.svg'
}

out_dir = r'E:\development\PWO\src\assets\images'

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

for name, wiki_file in files.items():
    url = get_wiki_image_url(wiki_file)
    if url:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req, context=ctx) as response:
            with open(os.path.join(out_dir, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {name}")
    else:
        print(f"Failed to find URL for {wiki_file}")

# For IPO Pakistan
try:
    ipo_url = 'https://ipo.gov.pk/sites/default/files/logo_1_0.png'
    req = urllib.request.Request(ipo_url, headers={'User-Agent': 'Mozilla/5.0'})
    with urllib.request.urlopen(req, context=ctx) as response:
        with open(os.path.join(out_dir, 'ipo_pakistan.png'), 'wb') as out_file:
            out_file.write(response.read())
    print("Downloaded ipo_pakistan.png")
except Exception as e:
    print(f"Failed IPO: {e}")
