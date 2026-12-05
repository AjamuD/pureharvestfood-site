(function () {
 'use strict';
 const cards=Array.from(document.querySelectorAll('.product-card')).filter(card=>!card.closest('#related-products'));
 const grid=cards[0]?.parentElement;if(!grid)return;
 const search=document.getElementById('catalog-search'),category=document.getElementById('catalog-category'),sort=document.getElementById('catalog-sort'),count=document.getElementById('catalog-count');
 const status=document.getElementById('catalog-status'),pages=document.getElementById('catalog-pages');
 let page=1;
 const name=card=>card.querySelector('h3').textContent.trim();
 const categories=Array.from(document.querySelectorAll('.category-tab')).map(tab=>tab.textContent.trim());
 categories.forEach(text=>{const option=document.createElement('option');option.value=text;option.textContent=text;category.append(option);});
 function render(){
  const query=search.value.trim().toLowerCase();
  const matches=cards.filter(card=>(category.value==='All Products'||card.querySelector('.text-gray-500').textContent.trim()===category.value)&&name(card).toLowerCase().includes(query));
  if(sort.value!=='featured')matches.sort((a,b)=>name(a).localeCompare(name(b))*(sort.value==='za'?-1:1));
  const perPage=Number(count.value),total=Math.max(1,Math.ceil(matches.length/perPage));page=Math.min(page,total);
  cards.forEach(card=>{card.hidden=true;card.style.display='none';});
  matches.slice((page-1)*perPage,page*perPage).forEach(card=>{card.hidden=false;card.style.display='block';grid.append(card);});
  status.textContent=matches.length?`${matches.length} products found. Page ${page} of ${total}.`:'No products match. Try another search or category.';
  pages.replaceChildren();
  for(let number=1;number<=total&&matches.length;number++){
   const button=document.createElement('button');button.type='button';button.textContent=String(number);button.className='border rounded px-4 py-2';button.setAttribute('aria-label','Page '+number);
   if(number===page)button.setAttribute('aria-current','page');
   button.addEventListener('click',()=>{page=number;render();pages.querySelector('[aria-current]')?.focus();});pages.append(button);
  }
  document.querySelectorAll('.category-tab').forEach(tab=>{const selected=tab.textContent.trim()===category.value;tab.classList.toggle('active',selected);tab.setAttribute('aria-pressed',String(selected));});
 }
 window.filterByCategory=function(value){category.value=categories.includes(value)?value:'All Products';page=1;const url=new URL(location.href);if(category.value==='All Products')url.searchParams.delete('category');else url.searchParams.set('category',category.value);history.replaceState(null,'',url);render();};
 search.addEventListener('input',()=>{page=1;render();});
 category.addEventListener('change',()=>window.filterByCategory(category.value));
 [sort,count].forEach(control=>control.addEventListener('change',()=>{page=1;render();}));
 const params=new URLSearchParams(location.search);category.value=categories.includes(params.get('category'))?params.get('category'):'All Products';render();
 const requested=params.get('product');
 if(requested){const card=cards.find(card=>card.dataset.inventoryKey===requested||name(card).toLowerCase().replace(/[^a-z0-9]+/g,'-')===requested);if(card)window.openProductModal(card);}
}());
