#!/usr/bin/env node
/**
 * Dynamic sitemap generator script.
 * Generates valid sitemap.xml with all active categories, products, and static routes.
 *
 * Usage: node scripts/generate-sitemap.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool } from '../server/src/lib/db.js';
import { sitemapEntries } from '../server/src/lib/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const esc = (s) => String(s).replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]);

function formatXml(entries) {
  const urls = entries.map((e) => {
    const lastmod = e.lastmod ? `\n    <lastmod>${new Date(e.lastmod).toISOString().slice(0, 10)}</lastmod>` : '';
    const images = (e.images || [])
      .map((src) => `\n    <image:image>\n      <image:loc>${esc(src)}</image:loc>\n    </image:image>`)
      .join('');
    const priority = e.loc === 'https://vishreastudio.com/' ? '\n    <priority>1.0</priority>' : e.loc.includes('/catalogue/') ? '\n    <priority>0.8</priority>' : e.loc.includes('/product/') ? '\n    <priority>0.7</priority>' : '\n    <priority>0.5</priority>';
    return `  <url>\n    <loc>${esc(e.loc)}</loc>${lastmod}${priority}${images}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join('\n')}\n</urlset>\n`;
}

async function main() {
  try {
    const entries = await sitemapEntries();
    const xml = formatXml(entries);
    const pubPath = path.join(root, 'client', 'public', 'sitemap.xml');
    const distPath = path.join(root, 'client', 'dist', 'sitemap.xml');

    fs.writeFileSync(pubPath, xml, 'utf8');
    console.log(`[sitemap] Wrote ${entries.length} URLs to ${pubPath}`);

    if (fs.existsSync(path.dirname(distPath))) {
      fs.writeFileSync(distPath, xml, 'utf8');
      console.log(`[sitemap] Wrote ${entries.length} URLs to ${distPath}`);
    }
  } catch (err) {
    console.error('[sitemap] Failed to generate sitemap:', err.message);
  } finally {
    try {
      await pool.end();
    } catch {}
  }
}

main();
