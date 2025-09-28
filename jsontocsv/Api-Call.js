const https = require('https');
const fs = require('fs');

const url = 'https://mtgjson.com/api/v5/LEA.json';
const file = fs.createWriteStream('LEA.json');

https.get(url, (response) => {
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Downloaded LEA.json successfully!');
  });
}).on('error', (err) => {
  fs.unlink('LEA.json', () => {});
  console.error('Error downloading file:', err.message);
});