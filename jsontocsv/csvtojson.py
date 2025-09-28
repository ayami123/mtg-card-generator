import csv
import json

cards = []
with open('LEA_cards.csv', 'r', encoding='utf-8') as csvfile:
    reader = csv.DictReader(csvfile)
    for row in reader:
        cards.append(row)

with open('LEA_cards.json', 'w', encoding='utf-8') as jsonfile:
    json.dump(cards, jsonfile, indent=2, ensure_ascii=False)

print("Converted LEA_cards.csv to LEA_cards.json successfully.")