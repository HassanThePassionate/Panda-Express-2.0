import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);

// Read menu data
const menuDataPath = resolve(__dirname, '../src/data/menu-data.tsx');
const menuDataContent = readFileSync(menuDataPath, 'utf-8');

// Extract items array using regex (simple approach)
const itemsMatch = menuDataContent.match(/export const items = \[([\s\S]*?)\];/);
if (!itemsMatch) {
  throw new Error('Could not find items array in menu-data.tsx');
}

// Parse items to extract IDs
const itemsContent = itemsMatch[1];
const idMatches = itemsContent.matchAll(/id:\s*"([^"]+)"/g);
const menuItemIds = Array.from(idMatches, match => match[1]);

const BASE_URL = "https://pandaexpressnutritioncalcu.com";
const CURRENT_DATE = new Date().toISOString().split("T")[0];

// Main pages
const mainPages = [
  { path: "/", priority: 1.0, changefreq: "weekly" },
  { path: "/panda-express-menu", priority: 0.9, changefreq: "weekly" },
  { path: "/panda-express-allergen-menu", priority: 0.8, changefreq: "monthly" },
  { path: "/about", priority: 0.6, changefreq: "monthly" },
  { path: "/contact", priority: 0.5, changefreq: "monthly" },
  { path: "/privacy", priority: 0.3, changefreq: "yearly" },
  { path: "/terms", priority: 0.3, changefreq: "yearly" },
];

// Generate URL entries
const urlEntries = [
  ...mainPages.map(page => 
    `  <url>
    <loc>${BASE_URL}${page.path}</loc>
    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority.toFixed(1)}</priority>
  </url>`
  ),
  ...menuItemIds.map(id =>
    `  <url>
    <loc>${BASE_URL}/item/${id}</loc>
    <lastmod>${CURRENT_DATE}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
  )
].join('\n');

// Generate sitemap XML
const sitemapXML = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

// Write to file
const outputPath = resolve(__dirname, '../public/sitemap.xml');
writeFileSync(outputPath, sitemapXML, 'utf-8');

console.log(`✅ Sitemap generated successfully!`);
console.log(`   - Main pages: ${mainPages.length}`);
console.log(`   - Menu items: ${menuItemIds.length}`);
console.log(`   - Total URLs: ${mainPages.length + menuItemIds.length}`);
console.log(`   - Output: ${outputPath}`);

