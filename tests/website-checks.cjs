const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '..');
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    ['.git', 'node_modules', 'dist'].includes(entry.name) ? [] : entry.isDirectory() ? files(path.join(dir, entry.name)) : [path.join(dir, entry.name)]);
}
const html = files(root).filter(file => file.endsWith('.html'));
const contact = require('cheerio').load(fs.readFileSync(path.join(root, 'contact/index.html'), 'utf8'));
const connect = contact('h2').filter((_, element) => contact(element).text().trim() === 'Connect With Us').closest('section');
assert.match(connect.find('a[href="https://wa.me/18683618990"]').text(), /\+1 868 361-8990/);
for (const file of html) {
  const source = fs.readFileSync(file, 'utf8');
  const $ = require('cheerio').load(source);
  assert.equal($('main').length, 1, file + ': main landmark');
  assert.equal($('h1').length, 1, file + ': one primary heading');
  assert.equal($('meta[name="description"]').length, 1, file + ': description');
  const route = '/' + path.relative(root, file).replaceAll('\\', '/').replace(/index\.html$/, '');
  assert.equal($('link[rel="canonical"]').attr('href'), 'https://www.pureharvestfood.com' + route);
  assert.equal($('meta[property="og:url"]').attr('content'), 'https://www.pureharvestfood.com' + route);
  assert.equal(JSON.parse($('script[type="application/ld+json"]').text())['@type'], 'Organization');
  assert(!source.includes('cdn.tailwindcss.com'), file + ': no runtime CSS compiler');
  $('a[href],img[src],script[src],link[href]').each((_, element) => {
    const target = $(element).attr('href') || $(element).attr('src');
    if (target.startsWith('/') && !target.startsWith('//')) assert(fs.existsSync(path.join(root, target.split(/[?#]/)[0])), file + ': ' + target);
  });
  assert(!/YOUR_TURNSTILE_SITE_KEY|HACCP Certified|GMP Certified|Message Sent|added to cart|readdy\.ai\/api\/form/i.test(source), file);
  for (const form of source.matchAll(/<form\b[^>]*>/g)) assert(form[0].includes('data-whatsapp-enquiry'), file);
  for (const script of source.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (!/src=|application\/ld\+json/.test(script[1])) new vm.Script(script[2], { filename: file });
  }
}
const certificate = fs.readFileSync(path.join(root, 'assets/documents/certificate-of-incorporation.png'));
assert.equal(crypto.createHash('sha256').update(certificate).digest('hex'), '3aad483b029d43544b2760b2b69055043a85d12574acfb52a2fb3a4437a66782');
// Exercise the actual ordering handler without opening WhatsApp or sending a message.
let handler, opened;
let quantity = '3', valid = true;
const quantityInput = { get value() { return quantity; }, reportValidity: () => valid, focus() {} };
const modal = { querySelector: selector => selector.includes('number') ? quantityInput : null };
const document = {
  addEventListener: (_, callback) => { handler = callback; },
  getElementById: id => ({ 'product-modal': modal, 'modal-product-name': { textContent: 'Mango & Nut Mix' }, 'modal-order-size': { value: '75g' } })[id]
};
vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/whatsapp-ordering.js'), 'utf8'), {
  document, window: { open: url => { opened = url; } }
});
const event = { target: { closest: () => ({ id: 'add-to-cart-btn' }) }, preventDefault() {}, stopImmediatePropagation() {} };
handler(event);
const url = new URL(opened);
assert.equal(url.hostname, 'wa.me');
assert.equal(url.pathname, '/18683618990');
assert.match(url.searchParams.get('text'), /Mango & Nut Mix/);
assert.match(url.searchParams.get('text'), /Size: 75g/);
assert.match(url.searchParams.get('text'), /Quantity: 3/);
for (const bad of ['0', '-1', '1.5', '']) {
  quantity = bad; opened = undefined; handler(event); assert.equal(opened, undefined);
}
quantity = '2'; valid = false; handler(event); assert.equal(opened, undefined);
console.log(`Passed: ${html.length} HTML pages, inline script syntax, truthful forms/certification guards, certificate integrity, encoded product size/quantity, invalid quantities.`);
console.log('Passed: canonical URLs, metadata, organization schema, heading/main landmarks, local links and production CSS references.');
