import urllib.request
import json

url = 'https://www.dirxhealth.com/shoppingcart/productdetails_getprice?productId=338'
data = b'' # Empty body

try:
    req = urllib.request.Request(url, data=data, headers={'User-Agent': 'Mozilla/5.0', 'Content-Type': 'application/x-www-form-urlencoded'})
    res = urllib.request.urlopen(req)
    print(res.read().decode('utf-8'))
except Exception as e:
    print(e)
