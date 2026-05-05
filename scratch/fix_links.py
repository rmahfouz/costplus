import json

data = json.load(open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json'))
amazon_count = 0
dirx_count = 0

for med in data:
    for dose in med['doses']:
        for source in dose['sources']:
            if source['pharmacy'] == 'Amazon Pharmacy':
                source['url'] = f"https://www.amazon.com/s?k={med['baseName'].replace(' ', '+')}&i=amazon-pharmacy"
                amazon_count += 1
            elif source['pharmacy'] == 'DiRx':
                source['url'] = f"https://www.dirxhealth.com/search?q={med['baseName'].replace(' ', '+')}"
                dirx_count += 1

json.dump(data, open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json', 'w'), indent=2)
print(f'Fixed {amazon_count} Amazon links and {dirx_count} DiRx links')
