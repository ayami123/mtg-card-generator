import json
import csv

with open('LEA.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

cards = data['data']['cards']

with open('LEA_cards.csv', 'w', newline='', encoding='utf-8') as csvfile:
    writer = csv.writer(csvfile)
    writer.writerow([
        'Name', 'Mana Cost', 'Converted Mana Cost', 'Type', 'Flavor Text',
        'Original Text', 'Rarity', 'Set Code', 'Artist', 'Color Identity'
    ])
    for card in cards:
        writer.writerow([
            card.get('name', ''),
            card.get('manaCost', ''),
            card.get('convertedManaCost', ''),
            card.get('type', ''),
            card.get('flavorText', ''),
            card.get('originalText', ''),
            card.get('rarity', ''),
            card.get('setCode', ''),
            card.get('artist', ''),
            ','.join(card.get('colorIdentity', []))
        ])
print("CSV file 'LEA_cards.csv' created successfully.")