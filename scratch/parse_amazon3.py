import re
import html as html_module

content = open('scratch/amazon_search2.html', encoding='utf-8').read()

# Find all search result cards by the data attribute
result_pattern = re.compile(r'data-component-type="s-search-result".*?(?=data-component-type="s-search-result"|$)', re.DOTALL)

# Better: find by asin attribute blocks
asin_blocks = re.findall(r'data-asin="(\w+)"[^>]*>.*?(?=data-asin="\w+"[^>]*>|$)', content, re.DOTALL)
print(f"Found {len(asin_blocks)} ASIN blocks")

# Parse each block for title, dose, and price
for i, block in enumerate(asin_blocks[:5]):
    # Unescape HTML entities
    text = html_module.unescape(block)
    
    # Find title
    title_m = re.search(r'<h2[^>]*>(.*?)</h2>', text, re.DOTALL)
    title = re.sub(r'<[^>]+>', '', title_m.group(1)).strip() if title_m else ''
    
    # Find mg mentions
    mg_mentions = re.findall(r'\d+\s*mg', text)
    
    # Find prices from a-offscreen spans
    prices = re.findall(r'<span class="a-offscreen">(\$[\d.]+)</span>', text)
    
    print(f"\n=== Block {i+1} ===")
    print(f"Title: {title[:100]}")
    print(f"Dosages: {mg_mentions[:5]}")
    print(f"Prices: {prices[:5]}")
