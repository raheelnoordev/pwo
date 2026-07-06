import urllib.request
import os
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

urls = {
    'al_habib.png': 'http://bankalhabib.com',
    'faysal.png': 'http://faysalbank.com',
    'easypaisa.png': 'http://easypaisa.com.pk',
    'askari.png': 'http://askaribank.com',
    'ubl.png': 'http://ubldigital.com',
    'meezan.png': 'http://meezanbank.com',
    'allied.png': 'http://abl.com',
    'makramah.png': 'http://bankmakramah.com'
}

out_dir = r'E:\development\PWO\src\assets\images\banks_web'
if not os.path.exists(out_dir):
    os.makedirs(out_dir)

for name, domain in urls.items():
    favicon_url = f"https://t3.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url={domain}&size=256"
    try:
        req = urllib.request.Request(favicon_url, headers={'User-Agent': 'Mozilla/5.0'})
        data = urllib.request.urlopen(req, context=ctx).read()
        with open(os.path.join(out_dir, name), 'wb') as f:
            f.write(data)
        print(f"Downloaded {name}")
    except Exception as e:
        print(f"Failed {name}: {e}")
