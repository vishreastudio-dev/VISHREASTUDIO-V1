import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import { productTitle, productAltText, productSpecs, productPrimaryKeyword, productMetaDescription } from '../../client/src/lib/productCopy.js';
import { productSchema, breadcrumbSchema } from '../../client/src/lib/schema.js';
import { CATEGORY_COPY, categoryHeading, complementaryCategories } from '../../client/src/content/categories.js';

test('Google Search Central: index.html has no <meta name="keywords">', () => {
  const html = fs.readFileSync('client/index.html', 'utf8');
  assert.equal(html.includes('<meta name="keywords"'), false, 'Deprecated meta keywords must not be present');
});

test('Google Search Central: server/src/lib/seo.js has no <meta name="keywords">', () => {
  const code = fs.readFileSync('server/src/lib/seo.js', 'utf8');
  assert.equal(code.includes('<meta name="keywords"'), false, 'Deprecated meta keywords must not be present');
});

test('PDP dynamic title tag matches [Product Name] - [Key Attribute/Category] | [Brand]', () => {
  const sampleProduct = {
    name: 'Sculpted Everyday Top',
    color: 'Ivory',
    material: 'Soft structured fabric',
    category: 'Tops',
    slug: 'sculpted-everyday-top',
  };
  const title = productTitle(sampleProduct);
  assert.equal(title.includes('Sculpted Everyday Top'), true);
  assert.equal(title.includes('Vishrea Studio'), true);
  assert.ok(title.length <= 60, `Title length (${title.length}) should be under 60 chars`);
});

test('Dynamic product alt text generated accurately from visible attributes', () => {
  const sampleProduct = {
    name: 'Sculpted Everyday Top',
    color: 'Ivory',
    category: 'Tops',
  };
  const alt = productAltText(sampleProduct, 0, 3);
  assert.equal(alt, 'Sculpted Everyday Top in ivory - Tops (View 1 of 3)');
});

test('Valid JSON-LD product schema has no keyword stuffing and matches visible fields', () => {
  const sampleProduct = {
    name: 'Soft Structure Coord',
    slug: 'soft-structure-coord',
    category: 'Coord Sets',
    color: 'Stone',
    material: 'Textured crepe',
    price_inr: 4290,
    available: true,
    variants: [
      { id: 'v1', sku: 'COORD-S', size_label: 'S', effective_price: 4290, in_stock: true }
    ],
  };
  const schema = productSchema(sampleProduct, 'https://vishreastudio.com/product/soft-structure-coord');
  assert.equal(schema['@type'], 'Product');
  assert.equal(schema.name, 'Soft Structure Coord');
  assert.equal(schema.brand['@type'], 'Brand');
  assert.equal(schema.brand.name, 'Vishrea Studio');
  assert.equal(schema.offers['@type'], 'Offer');
  assert.equal(schema.offers.price, '4290.00');
  assert.equal(schema.offers.priceCurrency, 'INR');
  assert.equal(schema.offers.availability, 'https://schema.org/InStock');
  assert.equal('keywords' in schema, false, 'Schema must not have keywords field');
});

test('Breadcrumb hierarchy conforms to Home > Category > Product', () => {
  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Tops', url: '/catalogue/tops' },
    { name: 'Sculpted Everyday Top', url: '/product/sculpted-everyday-top' }
  ];
  const schema = breadcrumbSchema('https://vishreastudio.com/product/sculpted-everyday-top', crumbs);
  assert.equal(schema['@type'], 'BreadcrumbList');
  assert.equal(schema.itemListElement.length, 3);
  assert.equal(schema.itemListElement[0].name, 'Home');
  assert.equal(schema.itemListElement[1].name, 'Tops');
  assert.equal(schema.itemListElement[2].name, 'Sculpted Everyday Top');
});

test('Complementary categories defined for internal cross-linking', () => {
  assert.ok(complementaryCategories('tops').includes('pants'));
  assert.ok(complementaryCategories('sweatshirts-hoodies').includes('tops'));
  assert.ok(complementaryCategories('pants').includes('tops'));
});
