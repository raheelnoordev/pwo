import urllib.request
import os

urls = {
    'al_habib.png': 'https://logo.clearbit.com/bankalhabib.com',
    'faysal.png': 'https://logo.clearbit.com/faysalbank.com',
    'easypaisa.png': 'https://logo.clearbit.com/easypaisa.com.pk',
    'askari.png': 'https://logo.clearbit.com/askaribank.com',
    'makramah.png': 'https://logo.clearbit.com/bankmakramah.com'
}

out_dir = r'E:\development\PWO\src\assets\images\banks'

for name, url in urls.items():
    try:
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
        with urllib.request.urlopen(req) as response:
            with open(os.path.join(out_dir, name), 'wb') as out_file:
                out_file.write(response.read())
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")
