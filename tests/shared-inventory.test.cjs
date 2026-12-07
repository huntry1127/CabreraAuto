const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const vm=require('node:vm');
const path=existsSync('dist/inventory-source.js')?'dist/inventory-source.js':'inventory-source.js';
const url='https://cabreraautoservices.com/inventory.json';
const jeep={id:'compass',status:'available',year:2020,make:'Jeep',model:'Compass',price:15000,mileage:60000,images:[]};
function inventory(fetch){const window={};vm.runInNewContext(readFileSync(path,'utf8'),{window,fetch,URL,AbortController,setTimeout,clearTimeout});return window.CABRERA_INVENTORY_SOURCE;}
test('both origins use the canonical published inventory without credentials or stale cache',async()=>{
 let request;
 const source=inventory(async(input,options)=>{request={input,options};return {ok:true,json:async()=>[jeep,{...jeep,id:'sold',status:'sold'}]};});
 const result=await source.load({inventoryFile:url});
 assert.equal(request.input,url);assert.equal(request.options.cache,'no-store');assert.equal(request.options.credentials,'omit');assert.equal(result.source,'file');assert.equal(result.vehicles.length,1);assert.equal(result.vehicles[0].price,15000);
});
test('canonical inventory failures never show stale fallback prices',async()=>{
 await assert.rejects(inventory(async()=>({ok:false})).load({inventoryFile:url},[{...jeep,price:10000}]));
});
