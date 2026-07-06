import urllib.request
import re
import ssl

ctx = ssl.create_default_context()
ctx.check_hostname = False
ctx.verify_mode = ssl.CERT_NONE

try:
    req = urllib.request.Request('https://www.ipo.gov.pk', headers={'User-Agent': 'Mozilla/5.0'})
    html = urllib.request.urlopen(req, context=ctx).read().decode('utf-8', errors='ignore')
    matches = re.findall(r'<img[^>]+src=[\"\']([^\'\"]+)[\"\']', html)
    print("Found images:", [m for m in matches if 'logo' in m.lower()])
except Exception as e:
    print(e)
