const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..'),assets=path.join(base,'assets');
const source=fs.readFileSync(path.join(assets,'store.js'),'utf8');
const data=fs.readFileSync(path.join(assets,'catalog.js'),'utf8');
const storage=new Map();const context=vm.createContext({document:{body:{dataset:{}},getElementById:()=>null},localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)}});
vm.runInContext(data,context);const before=source.split("document.body.insertAdjacentHTML('afterbegin',header());")[0];vm.runInContext(before+'globalThis.test={products,topics,add,cart,stock,totals,get,write,read,esc};})();',context);const t=context.test;
const checks=[];function check(name,fn){fn();checks.push(name);console.log('PASS '+name)}
check('15 products, 10 distinct wellness topics',()=>{assert.equal(t.products.length,15);assert.equal(t.topics.length,10);assert.equal(new Set(t.products.map(x=>x.id)).size,15)});
check('Every product has a dedicated route',()=>{for(const p of t.products)assert.ok(fs.existsSync(path.join(base,'products',p.id+'.html')))});
check('All 30 HTML pages have valid local static asset references',()=>{const files=[...fs.readdirSync(base).filter(x=>x.endsWith('.html')).map(x=>path.join(base,x)),...fs.readdirSync(path.join(base,'products')).map(x=>path.join(base,'products',x))];assert.equal(files.length,30);for(const f of files){let html=fs.readFileSync(f,'utf8');for(const [,ref] of html.matchAll(/(?:href|src)="([^"#]+)"/g)){if(!/^(https?:|data:|mailto:|javascript:)/.test(ref))assert.ok(fs.existsSync(path.resolve(path.dirname(f),ref.split('?')[0])),f+' -> '+ref)}}});
check('Cart groups matching variants and separates different variants',()=>{t.write('cart',[]);let p=t.get('weekly');t.add(p,{size:'A5'});t.add(p,{size:'A5'});t.add(p,{size:'B5'},44);assert.equal(t.cart().length,2);assert.equal(t.cart()[0].qty,2);assert.equal(t.cart()[1].price,44)});
check('Inventory cap rejects over-order',()=>{t.write('cart',[]);let p=t.get('gift');for(let i=0;i<p.stock;i++)t.add(p);assert.equal(t.add(p),'Not enough demo inventory.');assert.equal(t.cart()[0].qty,p.stock)});
check('Coupon, physical shipping and tax totals',()=>{let v=t.totals([{id:'weekly',qty:1,price:34}],'FOLIO10','TN');assert.equal(v.discount,3.4);assert.equal(v.shipping,6);assert.equal(v.tax,2.98);assert.equal(v.total,39.58)});
check('Digital-only order has no shipping',()=>{assert.equal(t.totals([{id:'digital',qty:1,price:14}],'','TN').shipping,0)});
check('Free physical shipping threshold after discount',()=>{assert.equal(t.totals([{id:'gift',qty:1,price:69}],'FOLIO10','TN').shipping,0)});
check('Local state and stock calculations',()=>{t.write('sold',{weekly:3});assert.equal(t.stock(t.get('weekly')),17);assert.equal(t.read('sold',{}).weekly,3)});
check('HTML escaping for customer-entered values',()=>{assert.equal(t.esc('<script>'), '&lt;script&gt;')});
check('3 valid PDF template headers',()=>{for(const n of ['weekly-template.pdf','sleep-template.pdf','habit-template.pdf'])assert.equal(fs.readFileSync(path.join(assets,n)).subarray(0,4).toString(),'%PDF')});
console.log(`${checks.length} checks passed. Browser E2E not executed (administrator policy blocked Chromium navigation).`);
