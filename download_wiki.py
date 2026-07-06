import urllib.request
import json
import os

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
    'govt_pakistan.svg': 'State_emblem_of_Pakistan.svg',
    'govt_punjab.svg': 'Punjab_Government_Logo.svg'
}

out_dir = r'E:\development\PWO\src\assets\images'

for name, wiki_file in files.items():
    url = get_wiki_image_url(wiki_file)
    if url:
        print(f"Found URL for {name}: {url}")
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(out_dir, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {name}")
    else:
        print(f"Failed to find URL for {wiki_file}")

