import json
import random
import os

names = [
  "Abacavir", "Abacavir-Lamivudine", "Abiraterone Acetate", "Acamprosate Calcium", "Acarbose", "Acebutolol HCl", "Acetaminophen-Codeine", "Acetazolamide", "Acetic Acid", "Acyclovir", "Adapalene", "Adefovir Dipivoxil", "Albuterol Sulfate", "Alendronate Sodium", "Alfuzosin HCl ER", "Allopurinol", "Almotriptan Malate", "Alosetron HCl", "Alprazolam", "Amantadine HCl", "Ambrisentan", "Amiloride HCl", "Amiodarone HCl", "Amitriptyline HCl", "Amlodipine Besylate", "Amlodipine-Benazepril", "Amlodipine-Olmesartan", "Amlodipine-Valsartan", "Amoxicillin", "Amoxicillin-Clavulanate", "Amphetamine-Dextroamphet ER", "Ampicillin", "Anastrozole", "Apixaban", "Aprepitant", "Aripiprazole", "Armodafinil", "Aspirin", "Atenolol", "Atenolol-Chlorthalidone", "Atomoxetine HCl", "Atorvastatin Calcium", "Atovaquone", "Atropine Sulfate", "Azathioprine", "Azelastine HCl", "Azithromycin",
  "Baclofen", "Balsalazide Disodium", "Benazepril HCl", "Benazepril-Hydrochlorothiazide", "Benzonatate", "Benztropine Mesylate", "Betamethasone Dipropionate", "Betamethasone Valerate", "Bicalutamide", "Bimatoprost", "Bisoprolol Fumarate", "Bisoprolol-Hydrochlorothiazide", "Brimonidine Tartrate", "Bromocriptine Mesylate", "Budesonide", "Budesonide ER", "Bumetanide", "Buprenorphine HCl", "Buprenorphine-Naloxone", "Bupropion HCl", "Bupropion XL", "Buspirone HCl", "Butalbital-Acetaminophen-Caffeine",
  "Cabergoline", "Calcipotriene", "Calcitriol", "Calcium Acetate", "Candesartan Cilexetil", "Candesartan-Hydrochlorothiazide", "Capecitabine", "Captopril", "Carbamazepine", "Carbidopa-Levodopa", "Carisoprodol", "Carvedilol", "Cefdinir", "Cefuroxime Axetil", "Celecoxib", "Cephalexin", "Cetirizine HCl", "Cevimeline HCl", "Chlorhexidine Gluconate", "Chlorthalidone", "Cholecalciferol", "Cholestyramine Light", "Cilostazol", "Cinacalcet HCl", "Ciprofloxacin HCl", "Citalopram Hydrobromide", "Clarithromycin", "Clindamycin HCl", "Clindamycin Phosphate", "Clobetasol Propionate", "Clomiphene Citrate", "Clonazepam", "Clonidine HCl", "Clopidogrel Bisulfate", "Clotrimazole-Betamethasone", "Clozapine", "Colchicine", "Colesevelam HCl", "Cyclobenzaprine HCl", "Cyclosporine Modified",
  "Dabigatran Etexilate", "Dapagliflozin", "Darifenacin ER", "Desipramine HCl", "Desloratadine", "Desmopressin Acetate", "Desvenlafaxine Succinate ER", "Dexamethasone", "Dexmethylphenidate HCl", "Dextroamphetamine Sulfate", "Diazepam", "Diclofenac Sodium", "Dicyclomine HCl", "Digoxin", "Diltiazem HCl", "Dimethyl Fumarate", "Diphenoxylate-Atropine", "Dipyridamole", "Divalproex Sodium", "Donepezil HCl", "Dorzolamide HCl", "Dorzolamide-Timolol", "Doxazosin Mesylate", "Doxepin HCl", "Doxycycline Hyclate", "Doxycycline Monohydrate", "Drospirenone-Ethinyl Estradiol", "Duloxetine HCl", "Dutasteride",
  "Edarbi", "Efavirenz", "Eletriptan Hydrobromide", "Enalapril Maleate", "Enoxaparin Sodium", "Entecavir", "Epinephrine", "Eplerenone", "Escitalopram Oxalate", "Esomeprazole Magnesium", "Estradiol", "Eszopiclone", "Ethambutol HCl", "Ethosuximide", "Etodolac", "Exemestane", "Ezetimibe"
]
doses = ["5mg", "10mg", "20mg", "25mg", "50mg", "100mg", "250mg", "500mg"]
counts = [30, 60, 90]

data = []
for name in names:
    data.append({
        "name": name,
        "price": f"${round(random.uniform(4.0, 50.0), 2):.2f}",
        "dose": random.choice(doses),
        "pillCount": random.choice(counts)
    })

os.makedirs("src/data", exist_ok=True)
with open("src/data/medications.json", "w") as f:
    json.dump(data, f, indent=2)
