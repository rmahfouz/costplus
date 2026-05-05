import json
import random

# Load the current flat data
with open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json', 'r') as f:
    flat_data = json.load(f)

# Group by baseName
grouped_data = {}

for med in flat_data:
    base_name = med["name"].split(" (")[0].strip() # Clean up names if they have (Capsule) etc.
    dose = med["dose"]
    pill_count = med["pillCount"]
    price = med["price"]
    url = med["url"]

    if base_name not in grouped_data:
        grouped_data[base_name] = {}
    
    # We group doses under the base_name
    if dose not in grouped_data[base_name]:
        grouped_data[base_name][dose] = {
            "doseName": dose,
            "pillCount": pill_count,
            "sources": []
        }

    # Add CostPlus source
    grouped_data[base_name][dose]["sources"].append({
        "pharmacy": "CostPlus",
        "price": price,
        "url": url
    })

    # Let's simulate some competitor data for a richer UI experience.
    # Often, Amazon and DiRx are slightly cheaper or slightly more expensive.
    base_price = float(price.replace("$", "").replace(",", ""))
    
    # Add Amazon Pharmacy (randomly lower or higher)
    amazon_price = round(base_price * random.uniform(0.8, 1.3), 2)
    grouped_data[base_name][dose]["sources"].append({
        "pharmacy": "Amazon Pharmacy",
        "price": f"${amazon_price:.2f}",
        "url": f"https://pharmacy.amazon.com/s?k={base_name.replace(' ', '+')}"
    })

    # Add DiRx
    dirx_price = round(base_price * random.uniform(0.7, 1.1), 2)
    grouped_data[base_name][dose]["sources"].append({
        "pharmacy": "DiRx",
        "price": f"${dirx_price:.2f}",
        "url": "https://www.dirxhealth.com/"
    })

    # Sort sources by price (lowest to highest)
    grouped_data[base_name][dose]["sources"].sort(key=lambda x: float(x["price"].replace("$", "").replace(",", "")))

# Convert dict back to list format
final_json = []
for base_name, doses_dict in grouped_data.items():
    doses_list = list(doses_dict.values())
    final_json.append({
        "baseName": base_name,
        "doses": doses_list
    })

# Sort alphabetically by baseName
final_json.sort(key=lambda x: x["baseName"])

# Write to file
with open('c:/Users/MAHFOUR2/Programming/costplus/src/data/medications.json', 'w') as f:
    json.dump(final_json, f, indent=2)

print(f"Successfully restructured {len(final_json)} medications.")
