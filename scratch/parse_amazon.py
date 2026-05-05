import re
html = open('scratch/amazon_search2.html', encoding='utf-8').read()

# Extract all price patterns with surrounding context
prices = [(m.start(), m.group()) for m in re.finditer(r'\$\d+\.\d{2}', html)]
for start, price in prices[:10]:
    snippet = html[max(0,start-200):start+100].replace('\n', ' ').replace('\r', '')
    print(f"PRICE: {price}")
    print(f"CONTEXT: {snippet}")
    print()
