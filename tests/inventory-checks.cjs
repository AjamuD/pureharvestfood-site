const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const text={nodeType:3,textContent:' In Stock '};const classes=new Set(['in-stock']);
const indicator={classList:{remove(...values){values.forEach(value=>classes.delete(value));},add(value){classes.add(value);}},parentElement:{childNodes:[text]}};
const card={querySelector(selector){return selector==='h3'?{textContent:'Garlic Flakes'}:indicator;},getAttribute(){return 'garlic-powder';}};
let expire;
const window={PURE_HARVEST_INVENTORY_ENDPOINT:'disabled-for-unit-test',clearTimeout(){},setTimeout(callback){expire=callback;}};
const document={querySelectorAll(selector){return selector==='.stock-indicator'?[indicator]:[card];}};
vm.runInNewContext(fs.readFileSync('assets/js/inventory-status.js','utf8'),{window,document});
assert.match(text.textContent,/Ask about availability/);
const receive=window.PureHarvestInventory.receive;
receive({updatedAt:new Date().toISOString(),products:[{key:'garlic-powder',status:'Out of Stock'}]});
assert.match(text.textContent,/Feed reports: Out of Stock/);assert(classes.has('out-of-stock'));
expire();assert.match(text.textContent,/Ask about availability/);
for(const payload of [null,{products:[]},{updatedAt:'2020-01-01',products:[{key:'garlic-powder',status:'In Stock'}]},{updatedAt:new Date().toISOString(),products:[{key:'garlic-powder',status:'invented'}]}]){
 receive(payload);assert.match(text.textContent,/Ask about availability/);
}
console.log('Passed: inventory default, valid feed status, expiry, missing, stale and invalid data.');
