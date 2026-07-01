const fs = require('fs');
const path = require('path');
const https = require('https');
const { PRODUCTS } = require('./catalog');

const productsDir = path.join(__dirname, 'images', 'products');

// Products we already generated real AI images for
const skipProducts = ['mangosteen', 'miyazaki', 'ice_apple', 'avocado', 'jackfruit', 'soursop', 'dragon'];

async function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest)) {
      resolve(); // skip if already exists
      return;
    }
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        // Follow redirect
        return downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => reject(err));
    });
  });
}

async function run() {
  console.log('Starting image download...');
  for (const p of PRODUCTS) {
    if (skipProducts.includes(p.id)) continue;

    console.log(`Downloading images for ${p.name}...`);
    // Clean up the fruit name for the search query
    const query = encodeURIComponent(p.name.split('(')[0].trim().toLowerCase().replace(/ /g, ''));
    
    try {
      // We save them as .png so we don't have to rewrite the HTML generator
      await downloadImage(`https://loremflickr.com/800/800/${query},fruit?lock=1`, path.join(productsDir, `${p.id}_2.png`));
      await downloadImage(`https://loremflickr.com/800/800/${query},fruit?lock=2`, path.join(productsDir, `${p.id}_3.png`));
      await downloadImage(`https://loremflickr.com/800/800/${query},fruit?lock=3`, path.join(productsDir, `${p.id}_4.png`));
    } catch (err) {
      console.error(`Error downloading for ${p.id}:`, err.message);
    }
    
    // Pause for 1 second between products to avoid getting blocked by loremflickr
    await new Promise(r => setTimeout(r, 1000));
  }
  console.log('Done!');
}

run();
