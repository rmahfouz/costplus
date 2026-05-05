import json

scraped_data = [
    {"name": "Acebutolol HCl", "dose": "200mg", "price": "$21.57", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/acebutolol-hcl-200mg-capsule-sectral/"},
    {"name": "Acyclovir", "dose": "400mg", "price": "$6.68", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/Acyclovir-400mg-Tablet/"},
    {"name": "Albendazole", "dose": "200mg", "price": "$99.01", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/albendazole-200mg-tablet/"},
    {"name": "Aliskiren Fumarate", "dose": "150mg", "price": "$99.93", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/aliskiren-fumarate-150mg-tablet-tekturna/"},
    {"name": "Amiloride HCl", "dose": "5mg", "price": "$9.96", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/amiloride-hcl-5mg-tablet-midamor/"},
    {"name": "Amitriptyline", "dose": "100mg", "price": "$7.93", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/amitriptyline-100mg-tablet/"},
    {"name": "Amlodipine", "dose": "10mg", "price": "$5.30", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/amlodipine-10mg-tablet/"},
    {"name": "Amlodipine-Atorvastatin", "dose": "10mg", "price": "$27.62", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/amlodipine-atorvastatin-10-10mg-tablet-caduet/"},
    {"name": "Amoxicillin", "dose": "250mg", "price": "$6.38", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/amoxicillin-250mg-capsule/"},
    {"name": "Aripiprazole", "dose": "10mg", "price": "$7.76", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/aripiprazole-10mg-tablet/"},
    {"name": "Atorvastatin", "dose": "10mg", "price": "$5.26", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/atorvastatin-10mg-tablet/"},
    {"name": "Azithromycin", "dose": "250mg", "price": "$9.37", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/azithromycin-250mg-tablet/"},
    {"name": "Brenzavvy (Bexagliflozin)", "dose": "20mg", "price": "$49.85", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/brenzavvy-20mg/"},
    {"name": "Bupropion XL", "dose": "150mg", "price": "$5.99", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/bupropionxl-150mg-tablet/"},
    {"name": "Calcium Acetate", "dose": "667mg", "price": "$8.80", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/calcium-acetate-phos-binder-667mg-tablet-calphron/"},
    {"name": "Cinacalcet HCl", "dose": "30mg", "price": "$18.01", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/cinacalcet-hcl-30mg-tablet/"},
    {"name": "Dapagliflozin", "dose": "5mg", "price": "$8.01", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/dapagliflozin-propanediol-5mg-tablet-farxiga/"},
    {"name": "Ezetimibe", "dose": "10mg", "price": "$6.38", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/ezetimibe-10mg-tablet/"},
    {"name": "Famotidine", "dose": "10mg", "price": "$6.50", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/famotidine-10mg-tablet/"},
    {"name": "Lansoprazole DR", "dose": "15mg", "price": "$10.75", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/lansoprazole-15mg-capsule/"},
    {"name": "Meloxicam", "dose": "10mg", "price": "$275.44", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/meloxicam-10mg-capsule-vivlodex/"},
    {"name": "Pantoprazole Sodium", "dose": "20mg", "price": "$6.07", "pillCount": 30, "url": "https://www.costplusdrugs.com/medications/pantoprazoledelayedreleasedr-20mg-tablet/"}
]

with open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json', 'w') as f:
    json.dump(scraped_data, f, indent=2)
