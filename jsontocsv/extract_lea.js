const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, 'LEA.json');
const outputPath = path.join(__dirname, 'LEA_cards.csv');

const fields = [
  'name',
  'manaCost',
  'convertedManaCost',
  'type',
  'flavorText',
  'originalText',
  'rarity',
  'setCode',
  'artist',
  'colorIdentity'
];

const header = [
  'Name',
  'Mana Cost',
  'Converted Mana Cost',
  'Type',
  'Flavor Text',
  'Original Text',
  'Rarity',
  'Set Code',
  'Artist',
  'Color Identity'
];

const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'));
const cards = data.data.cards;

const rows = [header.join(',')];

cards.forEach(card => {
  const row = fields.map(field => {
    if (field === 'colorIdentity') {
      return (card.colorIdentity || []).join(',');
    }
    return (card[field] || '').toString().replace(/"/g, '""');
  });
  rows.push(row.join(','));
});

fs.writeFileSync(outputPath, rows.join('\n'), 'utf8');
console.log('CSV file LEA_cards.csv created successfully.');