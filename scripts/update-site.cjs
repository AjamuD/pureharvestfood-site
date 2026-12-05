const fs = require('node:fs');
const path = require('node:path');
const cheerio = require('cheerio');
const sharp = require('sharp');
const domain = 'https://www.pureharvestfood.com';
function files(dir) { return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => e.name.startsWith('.') || e.name === 'node_modules' ? [] : e.isDirectory() ? files(path.join(dir,e.name)) : [path.join(dir,e.name)]); }
const descriptions = {
 '/':'Explore Pure Harvest Caribbean foods from Tobago. Browse products, enquire on WhatsApp, and find company information and documents.',
 '/about/':'Learn about Pure Harvest Group of Companies Ltd., based in Congo Hill, Moriah, Tobago, and explore its Caribbean food range.',
 '/shop/':'Browse Pure Harvest spices, Nutri-Fuse mixes, caramel browning, accra mixes and tropical fruits. Confirm prices and availability on WhatsApp.',
 '/contact/':'Contact Pure Harvest in Tobago for product, order and business enquiries. Prepare a WhatsApp message or use the published email and phone.',
 '/retailer/':'Enquire about stocking Pure Harvest products. Share your business details and confirm wholesale arrangements directly with Pure Harvest.',
 '/cart/':'Arrange Pure Harvest orders directly through WhatsApp. Confirm products, prices, availability, payment and delivery before ordering.',
 '/certificates/incorporation/':'View and download the preserved Certificate of Incorporation for Pure Harvest Group of Companies Ltd. Read the current certification notice.',
 '/certificates/origin/':'Ask Pure Harvest about trade and origin documentation for your proposed order and destination.',
 '/privacy-policy/':'Read how Pure Harvest website enquiries work, when details are shared with WhatsApp, and how to contact the company about privacy.',
 '/terms-and-conditions/':'Read Pure Harvest ordering information: enquiries, confirmation of prices and availability, payment and delivery arrangements.',
 '/recipes/brown-stew-chicken/':'Explore a Caribbean brown stew chicken recipe using caramel browning, with ingredients, preparation steps and cooking tips.',
 '/founder/ajamu-daniel/':'Meet Ajamu Daniel, founder of Pure Harvest Group of Companies Ltd. in Tobago, and learn about the business.',
 '/team/candice-joseph/':'Read the Pure Harvest team profile for Candice Joseph and find contact information for the company.',
 '/shop/accra-mix/':'Explore Pure Harvest accra mixes and ask about ingredients, sizes, current availability and preparation information.',
 '/shop/caramel-browning/':'Explore Pure Harvest caramel browning varieties and enquire about current sizes, prices and delivery options.',
 '/shop/dehydrated-spices/':'Explore Pure Harvest dehydrated spices from Tobago. Ask about current product availability, sizes and prices.',
 '/shop/nutri-fuse/':'Explore Pure Harvest Nutri-Fuse nut mixes, flavour options and package sizes. Confirm prices and availability directly.',
 '/shop/tropical-fruits/':'Explore Pure Harvest tropical fruit products and enquire about current sizes, ingredients, prices and availability.'
};
const iconNames = {instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',whatsapp:'WhatsApp','menu-line':'Open navigation','close-line':'Close','arrow-left':'Previous','arrow-right':'Next','arrow-up':'Back to top',search:'Search',share:'Share',heart:'Save',printer:'Print',download:'Download'};
async function main() {
 const pages=files('.').filter(f=>f.endsWith('.html')); const routes=[];
 for(const file of pages){
  let source=fs.readFileSync(file,'utf8');
  source=source.replace(/<script[^>]*src="https:\/\/cdn\.tailwindcss.com[^"<>]*"[^>]*><\/script>/g,'<link rel="stylesheet" href="/assets/css/site.css">').replace(/<script>tailwind\.config=[\s\S]*?<\/script>/g,'');
  source=source.replace(/<script id="mobile-menu-script">[\s\S]*?<\/script>/g,'');
  // A manually controlled carousel avoids unpausable motion and hidden slide announcements.
  source=source.replace(/slideInterval = setInterval\(nextSlide, 6000\);/g,'');
  source=source.replace("querySelectorAll('button,a[href],input')","querySelectorAll('button,a[href],input,select,textarea,[tabindex=\"0\"]')");
  const $=cheerio.load(source); const route='/'+file.replaceAll('\\','/').replace(/index\.html$/,'');routes.push(route);
  const title=$('title').text(),desc=descriptions[route]; if(!desc)throw new Error(route);
  $('meta[name="description"],link[rel="canonical"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]').remove();
  const meta=(attrs)=>$('head').append($('<meta>').attr(attrs));
  meta({name:'description',content:desc});$('head').append($('<link>').attr({rel:'canonical',href:domain+route}));
  for(const [key,value] of Object.entries({type:'website',title,description:desc,url:domain+route,site_name:'Pure Harvest',image:domain+'/assets/images/local/117959135c1f1a6fecd6b5698ea16259.webp','image:alt':'Pure Harvest logo'}))meta({property:'og:'+key,content:value});
  meta({name:'twitter:card',content:'summary'});
  $('head').append($('<script type="application/ld+json">').text(JSON.stringify({'@context':'https://schema.org','@type':'Organization','@id':domain+'/#organization',name:'Pure Harvest Group of Companies Ltd.',url:domain+'/',logo:domain+'/assets/images/local/117959135c1f1a6fecd6b5698ea16259.webp',email:'pureharvest2022@gmail.com',telephone:'+1-868-361-8990',address:{'@type':'PostalAddress',streetAddress:'Congo Hill, Moriah',addressLocality:'Tobago',addressCountry:'TT'}})));
  if(!$('main').length){const header=$('body > header').first(), footer=$('body > footer').first();const main=$('<main id="main-content" tabindex="-1">');if(header.length){header.after(main);let node=main.next();while(node.length&&!node.is('footer,script')){const next=node.next();main.append(node);node=next;}}else{$('body').prepend(main);}}
  $('main').first().attr({id:'main-content',tabindex:'-1'});$('body').prepend('<a class="skip-link" href="#main-content">Skip to content</a>');
  $('h1').slice(1).each((_,el)=>{el.tagName='h2';el.name='h2';});
  $('nav').each((i,el)=>{if(!$(el).attr('aria-label'))$(el).attr('aria-label',i?'Additional navigation':'Main navigation');});
  $('#mobile-menu-button').attr({'aria-label':'Open navigation','aria-expanded':'false','aria-controls':'mobile-menu'});
  $('button,a').each((_,el)=>{const n=$(el);if(n.text().trim()||n.attr('aria-label')||n.find('img[alt]').length)return;const icon=n.find('i').attr('class')||'';for(const [key,name]of Object.entries(iconNames)){if(icon.includes(key)){n.attr('aria-label',name);break;}}});
  $('.slider-dot').each((i,el)=>$(el).attr('aria-label',`Show image ${i+1}`));
  $('input').each((i,el)=>{const n=$(el),id=n.attr('id');if(n.attr('aria-label')||n.closest('label').length||(id&&$(`label[for="${id}"]`).length))return;const type=n.attr('type');if(type==='hidden')return;const label=n.attr('placeholder')||(type==='number'?'Quantity':type==='range'?(id||'Price range').replaceAll('-',' '):type==='checkbox'?n.parent().text().trim():type==='radio'?'Package size '+n.attr('value'):'Search products');n.attr('aria-label',label||'Select option');});
  $('button').each((_,el)=>{const n=$(el);if(n.text().trim()==='+')n.attr('aria-label','Increase quantity');if(n.text().trim()==='-')n.attr('aria-label','Decrease quantity');});
  $('i[class*="ri-"]').attr('aria-hidden','true');
  $('img').each((i,el)=>{$(el).attr('decoding','async');if(i>1&&!$(el).closest('.hero-section,.slider-container').length)$(el).attr('loading','lazy');});
  for(const el of $('img').toArray()){const n=$(el),src=n.attr('src')||'';if(src.startsWith('/assets/')&&fs.existsSync('.'+src)&&!src.endsWith('.svg')){const m=await sharp('.'+src).metadata();n.attr({width:m.width,height:m.height});}}
  // Preserve current product photos, including external ones, pending the owner's replacements.
  $('[data-readdy]').removeAttr('data-readdy');
  $('a[href="#"]').each((_,el)=>{const n=$(el);if(n.attr('onclick')||n.hasClass('pagination-link'))return;const name=n.text().trim();const target={Home:'/',Shop:'/shop/','All Products':'/shop/','About Us':'/about/',Contact:'/contact/','Contact Us':'/contact/','Become a Retailer':'/retailer/','Privacy Policy':'/privacy-policy/','Terms & Conditions':'/terms-and-conditions/','Dehydrated Spices':'/shop/dehydrated-spices/','Caramel Browning':'/shop/caramel-browning/','Nutri-Fuse':'/shop/nutri-fuse/','Accra Mixes':'/shop/accra-mix/','Tropical Fruits':'/shop/tropical-fruits/'}[name];if(target)n.attr('href',target);});
  $('.stock-indicator').each((_,el)=>{const n=$(el);n.removeClass('in-stock low-stock out-of-stock').addClass('availability-unknown');n.parent().contents().filter((_,node)=>node.type==='text').each((_,node)=>{if(node.data.trim())node.data=' Ask about availability ';});});
  // No static stock promises: a successful inventory response can provide a live status.
  $('[disabled]').each((_,el)=>{const n=$(el);if(/Out of Stock/i.test(n.text())&&n.closest('.product-card').length)n.removeAttr('disabled').attr('data-whatsapp-order','').text('Ask about availability');});
  if(!$('#site-accessibility').length)$('body').append('<script id="site-accessibility" src="/assets/js/accessibility.js" defer></script>');
  $('head').append('<link rel="stylesheet" href="/assets/css/accessibility.css">');
  fs.writeFileSync(file,$.html());
 }
 fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+routes.filter(r=>r!='/cart/').map(r=>`  <url><loc>${domain+r}</loc></url>`).join('\n')+'\n</urlset>\n');
 fs.writeFileSync('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${domain}/sitemap.xml\n`);
}
main().catch(e=>{console.error(e);process.exitCode=1;});
