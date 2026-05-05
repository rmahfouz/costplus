import json

data = json.load(open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json'))
dirx_count = 0

for med in data:
    for dose in med['doses']:
        for source in dose['sources']:
            if source['pharmacy'] == 'DiRx':
                source['url'] = f"https://www.dirxhealth.com/search/SeeAll?term={med['baseName'].replace(' ', '+')}"
                dirx_count += 1

json.dump(data, open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json', 'w'), indent=2)
print(f'Fixed {dirx_count} DiRx links')
