import re
from bs4 import BeautifulSoup

html = open('scratch/amazon_search2.html', encoding='utf-8').read()
soup = BeautifulSoup(html, 'html.parser')

# Find all search result items
results = soup.select('[data-component-type="s-search-result"]')
print(f"Found {len(results)} results\n")

for i, result in enumerate(results[:5]):
    print(f"=== Result {i+1} ===")
    # Title
    title_el = result.select_one('h2, .a-size-medium, [class*="title"]')
    if title_el:
        print("Title:", title_el.get_text(strip=True)[:100])
    
    # Prices (offscreen = accessible text for screen readers, most accurate)
    prices = result.select('.a-offscreen')
    price_values = [p.get_text(strip=True) for p in prices if p.get_text(strip=True).startswith('$')]
    print("Prices found:", price_values[:5])
    
    # Any text mentioning "mg" for dosage
    text = result.get_text(separator=' ', strip=True)
    mg_matches = re.findall(r'\d+\s*mg', text)
    print("Dosages mentioned:", mg_matches[:5])
    
    print()
