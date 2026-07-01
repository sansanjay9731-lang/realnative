const fs = require('fs');
const path = require('path');
const { PRODUCTS } = require('./catalog.js');

const imagesDir = path.join(__dirname, 'images', 'products');
if (!fs.existsSync(imagesDir)) fs.mkdirSync(imagesDir, { recursive: true });

// Source generic images from the Antigravity artifact directory
const srcColdChain = "C:\\Users\\Sanjay Yellar\\.gemini\\antigravity\\brain\\809173db-966f-4bba-9f93-6782fec9e938\\generic_coldchain_1782739932371.png";
const srcFarm = "C:\\Users\\Sanjay Yellar\\.gemini\\antigravity\\brain\\809173db-966f-4bba-9f93-6782fec9e938\\generic_farm_1782739944471.png";
const srcPackaging = "C:\\Users\\Sanjay Yellar\\.gemini\\antigravity\\brain\\809173db-966f-4bba-9f93-6782fec9e938\\generic_packaging_1782739957359.png";

let count = 0;

for (const p of PRODUCTS) {
  const id = p.id;
  
  const img2 = path.join(imagesDir, `${id}_2.png`);
  const img3 = path.join(imagesDir, `${id}_3.png`);
  const img4 = path.join(imagesDir, `${id}_4.png`);

  if (!fs.existsSync(img2)) {
    fs.copyFileSync(srcFarm, img2);
    count++;
  }
  if (!fs.existsSync(img3)) {
    fs.copyFileSync(srcPackaging, img3);
    count++;
  }
  if (!fs.existsSync(img4)) {
    fs.copyFileSync(srcColdChain, img4);
    count++;
  }
}

console.log(`Padded galleries with ${count} generic fallback images.`);
