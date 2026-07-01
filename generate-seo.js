const fs = require('fs');
const path = require('path');
const { PRODUCTS } = require('./catalog');

const baseUrl = 'https://houseoffruits.in';
const outputDir = path.join(__dirname);

function generateSitemap() {
  const date = new Date().toISOString().split('T')[0];
  
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  
  // Base URLs
  const corePages = [
    '',
    '/index.html',
  ];
  
  corePages.forEach(page => {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}${page}</loc>\n`;
    xml += `    <lastmod>${date}</lastmod>\n`;
    xml += `    <changefreq>daily</changefreq>\n`;
    xml += `    <priority>1.0</priority>\n`;
    xml += `  </url>\n`;
  });
  
  // Product pages
  PRODUCTS.forEach(p => {
    xml += `  <url>\n`;
    xml += `    <loc>${baseUrl}/product/${p.id}.html</loc>\n`;
    xml += `    <lastmod>${date}</lastmod>\n`;
    xml += `    <changefreq>weekly</changefreq>\n`;
    xml += `    <priority>0.8</priority>\n`;
    xml += `  </url>\n`;
  });
  
  xml += `</urlset>`;
  
  fs.writeFileSync(path.join(outputDir, 'sitemap.xml'), xml);
  console.log('✅ sitemap.xml generated');
}

function generateRobots() {
  const txt = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
  fs.writeFileSync(path.join(outputDir, 'robots.txt'), txt);
  console.log('✅ robots.txt generated');
}

generateSitemap();
generateRobots();
