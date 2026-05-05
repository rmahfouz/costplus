import urllib.request
import re

req = urllib.request.Request('https://www.dirxhealth.com/amlodipine-besylate-5', headers={'User-Agent': 'Mozilla/5.0'})
html = urllib.request.urlopen(req).read().decode('utf-8')
print("productId in HTML:", 'productId' in html)
print("Matches for data-productid:", re.findall(r'data-productid=\"([0-9]+)\"', html)[:5])
