var me=Object.defineProperty;var ge=(t,e,s)=>e in t?me(t,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):t[e]=s;var C=(t,e,s)=>ge(t,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const i of a.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function s(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function r(n){if(n.ep)return;n.ep=!0;const a=s(n);fetch(n.href,a)}})();const he="modulepreload",fe=function(t,e){return new URL(t,e).href},J={},xe=function(e,s,r){let n=Promise.resolve();if(s&&s.length>0){let i=function(c){return Promise.all(c.map(p=>Promise.resolve(p).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),d=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));n=i(s.map(c=>{if(c=fe(c,r),c in J)return;J[c]=!0;const p=c.endsWith(".css"),u=p?'[rel="stylesheet"]':"";if(!!r)for(let w=o.length-1;w>=0;w--){const I=o[w];if(I.href===c&&(!p||I.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const h=document.createElement("link");if(h.rel=p?"stylesheet":he,p||(h.as="script"),h.crossOrigin="",h.href=c,d&&h.setAttribute("nonce",d),document.head.appendChild(h),p)return new Promise((w,I)=>{h.addEventListener("load",w),h.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return n.then(i=>{for(const o of i||[])o.status==="rejected"&&a(o.reason);return e().catch(a)})};function ye(t={}){const{immediate:e=!1,onNeedReload:s,onNeedRefresh:r,onOfflineReady:n,onRegistered:a,onRegisteredSW:i,onRegisterError:o}=t;let l,d;const c=async(u=!0)=>{await d};async function p(){if("serviceWorker"in navigator){if(l=await xe(async()=>{const{Workbox:u}=await import("./workbox-window.prod.es5-BBnX5xw4.js");return{Workbox:u}},[],import.meta.url).then(({Workbox:u})=>new u("./sw.js",{scope:"./",type:"classic"})).catch(u=>{o==null||o(u)}),!l)return;l.addEventListener("activated",u=>{(u.isUpdate||u.isExternal)&&(s?s():window.location.reload())}),l.addEventListener("installed",u=>{u.isUpdate||n==null||n()}),l.register({immediate:e}).then(u=>{i?i("./sw.js",u):a==null||a(u)}).catch(u=>{o==null||o(u)})}}return d=p(),c}const ie=[];let A=null;function $(t,e){const s=[],r=new RegExp(`^${t.replace(/\//g,"\\/").replace(/:([A-Za-z]+)/g,(n,a)=>(s.push(a),"([^/]+)"))}$`);ie.push({pattern:r,keys:s,handler:e})}function L(t){history.pushState({},"",t),F()}function be(t){const e=t.target.closest("a[href]");if(!e)return;const s=e.getAttribute("href");!s||s.startsWith("http")||s.startsWith("mailto:")||(t.preventDefault(),L(s))}async function F(){A==null||A(),A=null;const t=document.querySelector("#app");if(!t)return;const e=location.pathname.replace(/\/$/,"")||"/";for(const s of ie){const r=e.match(s.pattern);if(!r)continue;const n={};s.keys.forEach((i,o)=>{n[i]=decodeURIComponent(r[o+1]??"")});const a=await s.handler(t,n);typeof a=="function"&&(A=a);return}t.innerHTML=`
    <div class="mx-auto max-w-lg px-4 py-16 text-center">
      <h1 class="font-display text-2xl font-bold">404</h1>
      <p class="mt-2 text-mist">Nothing here.</p>
      <a href="/" class="mt-4 inline-block text-flame">Home</a>
    </div>`}function we(){document.addEventListener("click",be),window.addEventListener("popstate",()=>void F()),F()}const S={GPS_WINDOW_SIZE:5,GPS_SAMPLE_MS:1e3,RARITY_DROP_WEIGHT:{common:50,uncommon:30,rare:15,legendary:5},RARITY_BADGE_WEIGHT:{common:1,uncommon:2,rare:4,legendary:8},STUB_DELAY_MS:180};function k(t,e,s){const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${t}"/><stop offset="100%" stop-color="${s}"/>
  </linearGradient></defs>
  <rect width="400" height="400" fill="url(#g)"/>
  <circle cx="200" cy="180" r="90" fill="rgba(0,0,0,0.18)"/>
  <text x="200" y="210" text-anchor="middle" font-size="96">${e}</text>
</svg>`;return`data:image/svg+xml;charset=utf-8,${encodeURIComponent(r)}`}const x={candy:k("#3d1f0a","🍬","#e85d04"),skull:k("#1a0a0a","💀","#9b2226"),ghost:k("#1a1520","👻","#6c757d"),pumpkin:k("#2a1508","🎃","#f48c06"),bat:k("#0d1117","🦇","#3d5a3d"),potion:k("#0f1a14","🧪","#2a9d8f"),toilet:k("#1a1210","🚽","#9a8f7f"),heart:k("#2a0a12","💋","#c1121f"),broom:k("#1a1408","🧹","#e9c46a"),curse:k("#12081a","🧿","#7209b7")},G=[{id:"t-candy-corn",name:"Suspicious Candy Corn",type:"treat",tags:["wholesome","spooky"],rarity:"common",value:3,caption:"Still edible. Probably. Your dentist disagrees.",image:x.candy},{id:"t-glowstick",name:"Mood Glowstick",type:"treat",tags:["naughty","wholesome"],rarity:"common",value:2,caption:"Lights up the party. And your intentions.",image:x.potion},{id:"tr-flatulence",name:"Phantom Fart",type:"trick",tags:["gross"],rarity:"common",value:-2,caption:"Blame the ghost. Everyone knows it was you.",image:x.ghost},{id:"tr-toilet-paper",name:"TP Cape of Shame",type:"trick",tags:["gross","wholesome"],rarity:"common",value:-1,caption:"Wear it with pride. Or hide in the bathroom.",image:x.toilet},{id:"t-pumpkin-spice",name:"Forbidden Pumpkin Spice",type:"treat",tags:["wholesome","cursed"],rarity:"uncommon",value:5,caption:"It tastes like autumn and poor decisions.",image:x.pumpkin},{id:"t-bat-kiss",name:"Midnight Bat Kiss",type:"treat",tags:["naughty","spooky"],rarity:"uncommon",value:6,caption:"Consenting adults only. Bats included.",image:x.bat},{id:"tr-cursed-playlist",name:"Cursed Karaoke Cue",type:"trick",tags:["cursed","naughty"],rarity:"uncommon",value:-4,caption:"You will sing. Resistance is futile.",image:x.curse},{id:"tr-wet-wipe",name:"Emergency Wet Wipe",type:"trick",tags:["gross","wholesome"],rarity:"uncommon",value:-3,caption:"You needed this more than you want to admit.",image:x.toilet},{id:"t-love-potion",name:"Questionable Love Potion",type:"treat",tags:["naughty","cursed"],rarity:"rare",value:12,caption:"Side effects may include honesty and regrettable texts.",image:x.heart},{id:"t-broomstick",name:"VIP Broomstick Ride",type:"treat",tags:["spooky","wholesome"],rarity:"rare",value:10,caption:"Skip the line. Arrive dramatically.",image:x.broom},{id:"tr-haunted-debt",name:"Haunted Tab",type:"trick",tags:["cursed","naughty"],rarity:"rare",value:-8,caption:"You owe the bar a round. The spirits are watching.",image:x.skull},{id:"tr-gross-dare",name:"The Dare Nobody Wanted",type:"trick",tags:["gross","naughty"],rarity:"rare",value:-10,caption:"Details redacted. Your friends will never forget.",image:x.toilet},{id:"t-legendary-loot",name:"The Golden Thong of Destiny",type:"treat",tags:["naughty","cursed","spooky"],rarity:"legendary",value:25,caption:"Fashion? Trophy? Relic? Yes.",image:x.heart},{id:"tr-bottom-feeder",name:"Crown of the Mid",type:"trick",tags:["cursed","wholesome"],rarity:"legendary",value:-20,caption:"Not first. Not last. The void stares back.",image:x.skull},{id:"t-wholesome-soup",name:"Warm Soul Soup",type:"treat",tags:["wholesome"],rarity:"common",value:4,caption:"Unexpectedly comforting. Like a hug from a witch grandma.",image:x.potion},{id:"tr-spooky-tax",name:"Spectral Tax Audit",type:"trick",tags:["spooky","cursed"],rarity:"uncommon",value:-5,caption:"The afterlife wants receipts.",image:x.ghost}];function X(t){return G.find(e=>e.id===t)}const P=[{id:"house-porch",name:"The Porch of Temptation",theme:"Front door energy",description:"Where first impressions (and bad ideas) begin.",dropMin:1,dropMax:3,lootPool:[]},{id:"house-shed",name:"Shed of Secrets",theme:"Tools & trouble",description:"What happens in the shed stays… until the reveal.",dropMin:1,dropMax:4,lootPool:["tr-flatulence","tr-wet-wipe","tr-gross-dare","t-glowstick","t-bat-kiss","tr-cursed-playlist"]},{id:"house-hot-tub",name:"Bubbling Cauldron",theme:"Steamy",description:"Keep it classy. Or don’t.",dropMin:2,dropMax:3,lootPool:["t-love-potion","t-bat-kiss","t-legendary-loot","tr-haunted-debt","t-glowstick","tr-cursed-playlist"]},{id:"house-garage",name:"Garage of Mild Peril",theme:"Domestic chaos",description:"Home of unfinished projects and unfinished drinks.",dropMin:1,dropMax:3,lootPool:[]},{id:"house-tree",name:"The Judgment Tree",theme:"Outdoor omen",description:"The branches know your search history.",dropMin:1,dropMax:2,lootPool:["tr-spooky-tax","tr-haunted-debt","tr-bottom-feeder","t-broomstick","t-wholesome-soup","t-pumpkin-spice"]},{id:"house-bathroom",name:"Throne Room",theme:"Potty humor HQ",description:"Scan at your own risk. Wash your hands after.",dropMin:1,dropMax:3,lootPool:["tr-toilet-paper","tr-flatulence","tr-wet-wipe","tr-gross-dare","t-candy-corn","t-wholesome-soup"]}],E=[{id:"chip-1",order:1,title:"The Whispering Gate",clue:"Where guests first cross into the night — look low, near the welcome light.",hotCold:!0,lat:41.8781,lng:-87.6298},{id:"chip-2",order:2,title:"Lantern of False Hope",clue:"Follow the orange glow that isn’t a pumpkin. Indoors — no GPS, just your eyes.",hotCold:!1},{id:"chip-3",order:3,title:"The Reluctant Scarecrow",clue:"Out back, standing watch. When the meter screams, you’re close.",hotCold:!0,lat:41.8783,lng:-87.6295},{id:"chip-4",order:4,title:"Mirror That Knows Too Much",clue:"Inside, where reflections tell on you. Clue-only — trust the copy.",hotCold:!1},{id:"chip-5",order:5,title:"Final Offering",clue:"Return to the hub. The last chip hides in plain sight near the drinks.",hotCold:!0,lat:41.878,lng:-87.63}],U=(t,e)=>e.some(s=>t instanceof s);let ee,te;function ve(){return ee||(ee=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function ke(){return te||(te=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const q=new WeakMap,W=new WeakMap,H=new WeakMap;function Se(t){const e=new Promise((s,r)=>{const n=()=>{t.removeEventListener("success",a),t.removeEventListener("error",i)},a=()=>{s(T(t.result)),n()},i=()=>{r(t.error),n()};t.addEventListener("success",a),t.addEventListener("error",i)});return H.set(e,t),e}function $e(t){if(q.has(t))return;const e=new Promise((s,r)=>{const n=()=>{t.removeEventListener("complete",a),t.removeEventListener("error",i),t.removeEventListener("abort",i)},a=()=>{s(),n()},i=()=>{r(t.error||new DOMException("AbortError","AbortError")),n()};t.addEventListener("complete",a),t.addEventListener("error",i),t.addEventListener("abort",i)});q.set(t,e)}let V={get(t,e,s){if(t instanceof IDBTransaction){if(e==="done")return q.get(t);if(e==="store")return s.objectStoreNames[1]?void 0:s.objectStore(s.objectStoreNames[0])}return T(t[e])},set(t,e,s){return t[e]=s,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function oe(t){V=t(V)}function Ie(t){return ke().includes(t)?function(...e){return t.apply(z(this),e),T(this.request)}:function(...e){return T(t.apply(z(this),e))}}function Ce(t){return typeof t=="function"?Ie(t):(t instanceof IDBTransaction&&$e(t),U(t,ve())?new Proxy(t,V):t)}function T(t){if(t instanceof IDBRequest)return Se(t);if(W.has(t))return W.get(t);const e=Ce(t);return e!==t&&(W.set(t,e),H.set(e,t)),e}const z=t=>H.get(t);function Pe(t,e,{blocked:s,upgrade:r,blocking:n,terminated:a}={}){const i=indexedDB.open(t,e),o=T(i);return r&&i.addEventListener("upgradeneeded",l=>{r(T(i.result),l.oldVersion,l.newVersion,T(i.transaction),l)}),s&&i.addEventListener("blocked",l=>s(l.oldVersion,l.newVersion,l)),o.then(l=>{a&&l.addEventListener("close",()=>a()),n&&l.addEventListener("versionchange",d=>n(d.oldVersion,d.newVersion,d))}).catch(()=>{}),o}const Te=["get","getKey","getAll","getAllKeys","count"],Me=["put","add","delete","clear"],j=new Map;function se(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(j.get(e))return j.get(e);const s=e.replace(/FromIndex$/,""),r=e!==s,n=Me.includes(s);if(!(s in(r?IDBIndex:IDBObjectStore).prototype)||!(n||Te.includes(s)))return;const a=async function(i,...o){const l=this.transaction(i,n?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(o.shift())),(await Promise.all([d[s](...o),n&&l.done]))[0]};return j.set(e,a),a}oe(t=>({...t,get:(e,s,r)=>se(e,s)||t.get(e,s,r),has:(e,s)=>!!se(e,s)||t.has(e,s)}));const De=["continue","continuePrimaryKey","advance"],ae={},Y=new WeakMap,le=new WeakMap,Ae={get(t,e){if(!De.includes(e))return t[e];let s=ae[e];return s||(s=ae[e]=function(...r){Y.set(this,le.get(this)[e](...r))}),s}};async function*Ee(...t){let e=this;if(e instanceof IDBCursor||(e=await e.openCursor(...t)),!e)return;e=e;const s=new Proxy(e,Ae);for(le.set(s,e),H.set(s,z(e));e;)yield s,e=await(Y.get(s)||e.continue()),Y.delete(s)}function ne(t,e){return e===Symbol.asyncIterator&&U(t,[IDBIndex,IDBObjectStore,IDBCursor])||e==="iterate"&&U(t,[IDBIndex,IDBObjectStore])}oe(t=>({...t,get(e,s,r){return ne(e,s)?Ee:t.get(e,s,r)},has(e,s){return ne(e,s)||t.has(e,s)}}));const Le="hallo26",Ge=1;let _=null;function v(){return _||(_=Pe(Le,Ge,{upgrade(t){t.createObjectStore("meta"),t.createObjectStore("guests",{keyPath:"id"}),t.createObjectStore("activity",{keyPath:"id"})}})),_}const m={async getCurrentGuest(){const t=await v(),e=await t.get("meta","currentGuestId");return e?await t.get("guests",e)??null:null},async saveGuest(t,e=!0){const s=await v();await s.put("guests",t),e&&await s.put("meta",t.id,"currentGuestId")},async getAllGuests(){return(await v()).getAll("guests")},async clearCurrentGuest(){await(await v()).delete("meta","currentGuestId")},async getHunt(){return await(await v()).get("meta","hunt")??null},async saveHunt(t){await(await v()).put("meta",t,"hunt")},async isRevealed(){return await(await v()).get("meta","revealed")??!1},async setRevealed(t){await(await v()).put("meta",t,"revealed")},async pushActivity(t){const e=await v(),s={id:crypto.randomUUID(),at:t.at??new Date().toISOString(),kind:t.kind,message:t.message};await e.put("activity",s);const r=await e.getAll("activity");r.sort((n,a)=>a.at.localeCompare(n.at));for(const n of r.slice(40))await e.delete("activity",n.id)},async getActivity(){return(await(await v()).getAll("activity")).sort((e,s)=>s.at.localeCompare(e.at))},async resetAll(){const t=await v();await t.clear("meta"),await t.clear("guests"),await t.clear("activity")}};function He(t){let e=2166136261;for(let s=0;s<t.length;s++)e^=t.charCodeAt(s),e=Math.imul(e,16777619);return e>>>0}function Oe(t){let e=t>>>0;return()=>{e+=1831565813;let s=Math.imul(e^e>>>15,1|e);return s^=s+Math.imul(s^s>>>7,61|s),((s^s>>>14)>>>0)/4294967296}}function ce(t,e){const s=He(`${t}::${e.id}`),r=Oe(s),n=e.lootPool.length>0?G.filter(o=>e.lootPool.includes(o.id)):[...G],a=e.dropMin+Math.floor(r()*(e.dropMax-e.dropMin+1)),i=[];for(let o=0;o<a;o++){const l=Re(n,r);l&&i.push(l)}return i}function Re(t,e){if(t.length===0)return null;const s=S.RARITY_DROP_WEIGHT,r=t.reduce((a,i)=>a+s[i.rarity],0);let n=e()*r;for(const a of t)if(n-=s[a.rarity],n<=0)return a;return t[t.length-1]??null}const re={naughty:"Most Naughty",gross:"Filthiest",wholesome:"Wholesome Hero",cursed:"Most Cursed",spooky:"Spookiest"},y=(t=S.STUB_DELAY_MS)=>new Promise(e=>setTimeout(e,t));function N(t){return P.flatMap(e=>ce(t,e).map(s=>({itemId:s.id,houseId:e.id,obtainedAt:new Date().toISOString()})))}async function Be(t){let e=await m.getAllGuests();if(t&&!e.some(r=>r.id===t.id)&&(await m.saveGuest(t,!1),e=await m.getAllGuests()),e.length>=3)return e;const s=[{id:"demo-morgan",handle:"Morgan",selfieDataUrl:null,registeredAt:new Date(Date.now()-36e5).toISOString(),scannedHouses:P.map(r=>r.id),bag:N("demo-morgan")},{id:"demo-riley",handle:"Riley",selfieDataUrl:null,registeredAt:new Date(Date.now()-32e5).toISOString(),scannedHouses:P.map(r=>r.id),bag:N("demo-riley")},{id:"demo-sam",handle:"Sam",selfieDataUrl:null,registeredAt:new Date(Date.now()-28e5).toISOString(),scannedHouses:P.slice(0,4).map(r=>r.id),bag:N("demo-sam").slice(0,6)}];for(const r of s)e.some(n=>n.id===r.id)||await m.saveGuest(r,!1);return m.getAllGuests()}const g={async getCatalog(){return await y(),G},async getHouses(){return await y(),P},async getHouse(t){return await y(),P.find(e=>e.id===t)??null},async registerGuest(t,e){await y(280);const s={id:crypto.randomUUID(),handle:t.trim()||"Anonymous Ghoul",selfieDataUrl:e,registeredAt:new Date().toISOString(),bag:[],scannedHouses:[]};return await m.saveGuest(s),await m.pushActivity({kind:"register",message:`${s.handle} checked in`}),s},async getCurrentGuest(){return await y(60),m.getCurrentGuest()},async scanHouse(t){await y(220);const e=await m.getCurrentGuest();if(!e)throw new Error("Not registered");const s=P.find(a=>a.id===t);if(!s)throw new Error("Unknown house");if(e.scannedHouses.includes(t)){const a=e.bag.filter(i=>i.houseId===t).map(i=>X(i.itemId)).filter(i=>!!i);return{house:s,items:a,alreadyScanned:!0,guest:e}}const r=ce(e.id,s),n={...e,scannedHouses:[...e.scannedHouses,t],bag:[...e.bag,...r.map(a=>({itemId:a.id,houseId:t,obtainedAt:new Date().toISOString()}))]};return await m.saveGuest(n),await m.pushActivity({kind:"scan",message:`${n.handle} hit ${s.name} (+${r.length} drops)`}),{house:s,items:r,alreadyScanned:!1,guest:n}},async getHuntChips(){return await y(),E},async getHuntProgress(){return await y(60),m.getHunt()},async startHunt(t){await y(160);const e=await m.getHunt();if(e)return e;const s={guestId:t,foundChipIds:[],startedAt:new Date().toISOString(),completedAt:null};return await m.saveHunt(s),s},async findChip(t){await y(160);const e=await m.getCurrentGuest();if(!e)throw new Error("Not registered");let s=await m.getHunt();s||(s={guestId:e.id,foundChipIds:[],startedAt:new Date().toISOString(),completedAt:null});const r=E.find(a=>a.id===t);if(!r)throw new Error("Unknown chip");const n=E.find(a=>a.order===s.foundChipIds.length+1);if(!n||n.id!==t)throw new Error("Wrong chip — follow the clue order");if(!s.foundChipIds.includes(t)){const a=[...s.foundChipIds,t];s={...s,foundChipIds:a,completedAt:a.length>=E.length?new Date().toISOString():null},await m.saveHunt(s),await m.pushActivity({kind:"hunt_find",message:`${e.handle} found “${r.title}”`})}return s},async syncBag(){return await y(350),await m.pushActivity({kind:"sync",message:"Bag synced (stub)"}),{ok:!0,syncedAt:new Date().toISOString()}},async getActivity(){return await y(60),m.getActivity()},async getReveal(){await y(250);const t=await m.getCurrentGuest(),s=(await Be(t)).map(o=>{const l=o.bag.map(c=>X(c.itemId)).filter(c=>!!c),d=l.reduce((c,p)=>c+p.value,0);return{guest:o,netValue:d,bagItems:l}});s.sort((o,l)=>l.netValue-o.netValue);const r=s.slice(0,3).map(o=>o.guest.id),n=[...s].reverse().slice(0,3).map(o=>o.guest.id),i=Object.keys(re).map(o=>{let l=null,d=-1;for(const c of s){const p=c.bagItems.filter(u=>u.tags.includes(o)).reduce((u,M)=>u+S.RARITY_BADGE_WEIGHT[M.rarity],0);p>d&&(d=p,l=c.guest.id)}return{tag:o,label:re[o],winnerId:d>0?l:null,score:d}});return{guests:s,top3:r,bottom3:n,badges:i,revealed:await m.isRevealed()}},async triggerReveal(){return await y(160),await m.setRevealed(!0),await m.pushActivity({kind:"reveal",message:"Grand reveal triggered"}),this.getReveal()},async resetDemo(){await y(80),await m.resetAll()}};async function b(t,e){const s=(e==null?void 0:e.guest)!==void 0?e.guest:await g.getCurrentGuest(),r=[["/","Home"],["/trick","Treat"],["/hunt","Hunt"],["/bag","Bag"],["/reveal","Reveal"],["/admin","Admin"]],n=s?`<div class="border-t border-white/5 bg-bark/60 px-4 py-1.5 text-center text-xs text-mist">
        Playing as <span class="text-bone">${f(s.handle)}</span>
        · ${s.scannedHouses.length} houses · ${s.bag.length} items
      </div>`:"";return`
  <div class="min-h-dvh">
    <header class="sticky top-0 z-40 border-b border-white/5 bg-night/80 backdrop-blur-md">
      <div class="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3">
        <a href="/" class="font-display text-xl font-extrabold tracking-tight text-bone">
          HALLO<span class="text-ember">26</span>
        </a>
        <nav class="flex flex-wrap items-center gap-3 text-sm font-medium">
          ${r.map(([a,i])=>`<a href="${a}" class="text-mist hover:text-bone">${i}</a>`).join("")}
        </nav>
      </div>
      ${n}
    </header>
    <main class="mx-auto max-w-3xl px-4 py-8 pb-16">${t}</main>
  </div>`}function f(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function de(t,e=0){const s=t.type==="treat",r={common:"text-mist border-white/10",uncommon:"text-treat border-treat/30",rare:"text-flame border-flame/40",legendary:"text-ember border-ember/50"};return`
  <article class="animate-rise overflow-hidden rounded-2xl border border-white/10 bg-bark/80"
    style="animation-delay:${e*70}ms">
    <div class="relative aspect-[5/4] overflow-hidden">
      <img src="${t.image}" alt="" class="h-full w-full object-cover" />
      <div class="absolute inset-x-0 bottom-0 flex justify-between gap-2 bg-gradient-to-t from-night/90 to-transparent p-3">
        <span class="rounded-md px-2 py-0.5 text-xs font-semibold uppercase ${s?"bg-treat/90 text-night":"bg-trick/90 text-bone"}">${t.type}</span>
        <span class="rounded-md border bg-night/70 px-2 py-0.5 text-xs font-semibold capitalize ${r[t.rarity]}">${t.rarity}</span>
      </div>
    </div>
    <div class="space-y-2 p-4">
      <div class="flex items-start justify-between gap-3">
        <h3 class="font-display text-lg font-bold leading-tight">${f(t.name)}</h3>
        <span class="shrink-0 font-display text-lg font-bold ${t.value>=0?"text-treat":"text-trick"}">${t.value>0?`+${t.value}`:t.value}</span>
      </div>
      <p class="text-sm leading-relaxed text-mist">${f(t.caption)}</p>
      <div class="flex flex-wrap gap-1.5 pt-1">
        ${t.tags.map(n=>`<span class="rounded border border-white/10 px-2 py-0.5 text-[11px] uppercase tracking-wider text-mist">${n}</span>`).join("")}
      </div>
    </div>
  </article>`}function K(t,e){return`<a href="${e}" class="inline-block rounded-xl border border-white/15 px-5 py-3 font-semibold text-bone hover:bg-white/5">${t}</a>`}const We=async t=>{const e=await g.getCurrentGuest();t.innerHTML=await b(`
    <section class="relative min-h-[70vh] overflow-hidden rounded-3xl">
      <div class="absolute inset-0"
        style="background: linear-gradient(180deg, rgba(12,9,8,0.25) 0%, rgba(12,9,8,0.88) 72%, #0c0908 100%),
          radial-gradient(ellipse at 30% 40%, rgba(232,93,4,0.35), transparent 55%),
          radial-gradient(ellipse at 75% 65%, rgba(42,157,143,0.2), transparent 50%)"></div>
      <div class="relative flex min-h-[70vh] flex-col justify-end gap-5 p-8 sm:p-10">
        <p class="animate-rise font-display text-5xl font-extrabold tracking-tight sm:text-7xl">
          HALLO<span class="text-ember">26</span>
        </p>
        <h1 class="animate-rise max-w-xl font-display text-2xl font-bold leading-snug sm:text-3xl" style="animation-delay:70ms">
          Two offline-first party games. NFC taps. Pure chaos.
        </h1>
        <p class="animate-rise max-w-md text-mist" style="animation-delay:120ms">
          Vanilla TypeScript PWA POC — stubbed storage, IndexedDB bags, GPS averaging for hot/cold.
        </p>
        <div class="animate-rise flex flex-wrap gap-3" style="animation-delay:170ms">
          ${e?'<a href="/trick" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Start trick-or-treat</a>':'<a href="/register" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Check in</a>'}
          <a href="/hunt" class="rounded-xl border border-bone/20 bg-bone/5 px-5 py-3 font-semibold text-bone hover:bg-bone/10">Scavenger hunt</a>
        </div>
      </div>
    </section>
    <section class="mt-12 grid gap-8 sm:grid-cols-2">
      <div class="space-y-2">
        <h2 class="font-display text-xl font-bold">NFC Trick-or-Treat</h2>
        <p class="text-sm text-mist">Register, scan houses, deterministic loot, top &amp; bottom 3 win at reveal.</p>
        <a href="/trick" class="text-sm font-semibold text-flame">Open game →</a>
      </div>
      <div class="space-y-2">
        <h2 class="font-display text-xl font-bold">Scavenger Hunt</h2>
        <p class="text-sm text-mist">Clues + outdoor hot/cold (GPS window avg) + NFC confirm. Progress in IndexedDB.</p>
        <a href="/hunt" class="text-sm font-semibold text-flame">Open hunt →</a>
      </div>
    </section>
  `)},je=async t=>{if(await g.getCurrentGuest()){L("/trick");return}t.innerHTML=await b(`
    <div class="mx-auto max-w-lg space-y-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Registration chip</p>
        <h1 class="font-display text-3xl font-bold">Who’s crashing the party?</h1>
        <p class="text-sm text-mist">In production, the check-in NFC tag opens this page.</p>
      </div>
      <form id="reg-form" class="space-y-6">
        <label class="block space-y-2">
          <span class="text-sm font-medium">Name / handle</span>
          <input id="handle" required maxlength="24" placeholder="e.g. SpookyMike"
            class="w-full rounded-xl border border-white/10 bg-bark px-4 py-3 outline-none ring-ember placeholder:text-mist/50 focus:ring-2" />
        </label>
        <div class="space-y-2">
          <span class="text-sm font-medium">Selfie for the results board</span>
          <div class="flex items-center gap-4">
            <div id="selfie-preview" class="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-ember/40 bg-bark text-xs text-mist">No selfie</div>
            <div class="flex flex-wrap gap-2">
              <button type="button" id="btn-cam" class="rounded-lg bg-ember px-3 py-2 text-sm font-semibold text-night">Take selfie</button>
              <button type="button" id="btn-upload" class="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold">Upload</button>
              <button type="button" id="btn-ph" class="rounded-lg border border-white/15 px-3 py-2 text-sm font-semibold text-mist">Placeholder</button>
              <input id="file" type="file" accept="image/*" capture="user" class="hidden" />
            </div>
          </div>
          <p id="cam-err" class="hidden text-sm text-trick"></p>
        </div>
        <p id="reg-err" class="hidden text-sm text-trick"></p>
        <button type="submit" class="w-full rounded-xl bg-ember py-3 font-semibold text-night hover:bg-flame">Enter the night</button>
      </form>
    </div>
  `);let s=null;const r=t.querySelector("#selfie-preview");function n(a){s=a,r.innerHTML=`<img src="${a}" alt="" class="h-full w-full object-cover" />`}t.querySelector("#btn-ph").addEventListener("click",()=>{n(`data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320"><rect fill="#1a0f0a" width="320" height="320"/><circle cx="160" cy="130" r="54" fill="#e85d04"/><ellipse cx="160" cy="260" rx="90" ry="70" fill="#2a9d8f"/><text x="160" y="145" text-anchor="middle" font-size="40">🎃</text></svg>')}`)}),t.querySelector("#btn-upload").addEventListener("click",()=>{t.querySelector("#file").click()}),t.querySelector("#file").addEventListener("change",a=>{var l;const i=(l=a.target.files)==null?void 0:l[0];if(!i)return;const o=new FileReader;o.onload=()=>n(String(o.result)),o.readAsDataURL(i)}),t.querySelector("#btn-cam").addEventListener("click",async()=>{const a=t.querySelector("#cam-err");a.classList.add("hidden");try{const i=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:!1}),o=document.createElement("video");o.srcObject=i,await o.play(),await new Promise(p=>setTimeout(p,300));const l=document.createElement("canvas");l.width=320,l.height=320;const d=l.getContext("2d"),c=Math.min(o.videoWidth,o.videoHeight);d.drawImage(o,(o.videoWidth-c)/2,(o.videoHeight-c)/2,c,c,0,0,320,320),i.getTracks().forEach(p=>p.stop()),n(l.toDataURL("image/jpeg",.85))}catch{a.textContent="Camera unavailable — upload or use placeholder.",a.classList.remove("hidden")}}),t.querySelector("#reg-form").addEventListener("submit",async a=>{a.preventDefault();const i=t.querySelector("#handle").value,o=t.querySelector("#reg-err");try{await g.registerGuest(i,s),L("/trick")}catch{o.textContent="Registration failed (stub).",o.classList.remove("hidden")}})},_e=async t=>{const e=await g.getCurrentGuest();if(!e){t.innerHTML=await b(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Check in first</h1>
        <p class="text-sm text-mist">Registration chip → name + selfie before you roam.</p>
        <a href="/register" class="inline-block rounded-xl bg-ember px-5 py-3 font-semibold text-night">Register</a>
      </div>
    `);return}const s=await g.getHouses();t.innerHTML=await b(`
    <div class="space-y-8">
      <div class="space-y-2">
        <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Game 1</p>
        <h1 class="font-display text-3xl font-bold">NFC Trick-or-Treat</h1>
        <p class="max-w-xl text-sm text-mist">
          Simulate house chips below (production NFC opens <code class="text-flame">/house/:id</code>).
          One scan per house. Drops are deterministic.
        </p>
      </div>
      <div class="grid gap-3 sm:grid-cols-2">
        ${s.map((r,n)=>{const a=e.scannedHouses.includes(r.id);return`
            <a href="/house/${r.id}" class="animate-rise group rounded-2xl border border-white/10 bg-bark/70 p-5 hover:border-ember/40"
              style="animation-delay:${n*40}ms">
              <div class="flex items-start justify-between gap-2">
                <h2 class="font-display text-lg font-bold group-hover:text-flame">${f(r.name)}</h2>
                <span class="shrink-0 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase ${a?"bg-treat/20 text-treat":"bg-white/5 text-mist"}">${a?"Scanned":"Open"}</span>
              </div>
              <p class="mt-1 text-xs uppercase tracking-wider text-ember/80">${f(r.theme)}</p>
              <p class="mt-2 text-sm text-mist">${f(r.description)}</p>
              <p class="mt-3 text-xs text-mist/70">Drop ${r.dropMin}–${r.dropMax} items</p>
            </a>`}).join("")}
      </div>
      <div class="flex flex-wrap gap-3">
        ${K("View candy bag","/bag")}
        ${K("Grand reveal","/reveal")}
      </div>
    </div>
  `,{guest:e})},Ne=async(t,e)=>{const s=e.houseId;t.innerHTML=await b(`
    <div class="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <div class="h-16 w-16 animate-spin rounded-full border-4 border-ember/30 border-t-ember"></div>
      <p class="font-display text-xl font-bold">Rolling your loot…</p>
      <p class="text-sm text-mist">Deterministic seed · hash(you + house)</p>
    </div>
  `),await new Promise(r=>setTimeout(r,650));try{const r=await g.scanHouse(s);t.innerHTML=await b(`
      <div class="space-y-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">
            ${r.alreadyScanned?"Already scanned":"Fresh drop"}
          </p>
          <h1 class="font-display text-3xl font-bold">${f(r.house.name)}</h1>
          <p class="text-sm text-mist">
            ${r.alreadyScanned?"One scan per house — showing your original pull.":"Added to your bag. Keep roaming."}
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          ${r.items.map((n,a)=>de(n,a)).join("")}
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="/trick" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">More houses</a>
          ${K("Open bag","/bag")}
        </div>
      </div>
    `,{guest:r.guest})}catch(r){const n=r instanceof Error?r.message:"Scan failed";t.innerHTML=await b(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Scan blocked</h1>
        <p class="text-sm text-trick">${f(n)}</p>
        <a href="/register" class="text-flame">Go register →</a>
      </div>
    `)}},Fe=async t=>{const e=await g.getCurrentGuest();if(!e){t.innerHTML=await b(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Empty night</h1>
        <a href="/register" class="text-flame">Register to fill your bag →</a>
      </div>
    `);return}const s=await g.getCatalog(),r=e.bag.map(a=>s.find(i=>i.id===a.itemId)).filter(a=>!!a),n=r.reduce((a,i)=>a+i.value,0);t.innerHTML=await b(`
    <div class="space-y-8">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Candy bag</p>
          <h1 class="font-display text-3xl font-bold">${f(e.handle)}’s haul</h1>
        </div>
        <div class="text-right">
          <p class="text-xs uppercase tracking-wider text-mist">Net value</p>
          <p class="font-display text-3xl font-bold ${n>=0?"text-treat":"text-trick"}">
            ${n>0?`+${n}`:n}
          </p>
        </div>
      </div>
      ${r.length===0?'<p class="text-sm text-mist">No drops yet. <a href="/trick" class="text-flame">Hit a house</a>.</p>':`<div class="grid gap-4 sm:grid-cols-2">${r.map((a,i)=>de(a,i)).join("")}</div>`}
    </div>
  `,{guest:e})};class ue{constructor(e=S.GPS_WINDOW_SIZE){C(this,"windowSize");C(this,"readings",[]);if(e<1)throw new Error("GPS window size must be >= 1");this.windowSize=e}get size(){return this.windowSize}get count(){return this.readings.length}get readingsSnapshot(){return this.readings}push(e){const s={lat:e.lat,lng:e.lng,accuracy:e.accuracy,at:e.at??Date.now()};return this.readings.push(s),this.readings.length>this.windowSize&&this.readings.shift(),s}average(){if(this.readings.length===0)return null;const e=this.readings.length;let s=0,r=0,n=0,a=0;for(const i of this.readings)s+=i.lat,r+=i.lng,typeof i.accuracy=="number"&&(n+=i.accuracy,a++);return{lat:s/e,lng:r/e,accuracy:a?n/a:void 0,at:Date.now()}}clear(){this.readings=[]}static distanceMeters(e,s){const n=c=>c*Math.PI/180,a=n(s.lat-e.lat),i=n(s.lng-e.lng),o=n(e.lat),l=n(s.lat),d=Math.sin(a/2)**2+Math.cos(o)*Math.cos(l)*Math.sin(i/2)**2;return 2*6371e3*Math.asin(Math.sqrt(d))}}class Ue{constructor(e){C(this,"averager");C(this,"watchId",null);C(this,"simTimer",null);C(this,"listeners",new Set);this.averager=new ue(e)}get averagerInstance(){return this.averager}onUpdate(e){return this.listeners.add(e),()=>this.listeners.delete(e)}start(e){if(this.stop(),!((e==null?void 0:e.simulate)??!("geolocation"in navigator))&&"geolocation"in navigator){this.watchId=navigator.geolocation.watchPosition(r=>{const n=this.averager.push({lat:r.coords.latitude,lng:r.coords.longitude,accuracy:r.coords.accuracy}),a=this.averager.average();a&&this.emit(a,n)},()=>this.startSim(e==null?void 0:e.target),{enableHighAccuracy:!0,maximumAge:1e3,timeout:8e3});return}this.startSim(e==null?void 0:e.target)}startSim(e){const s=e??{lat:41.8781,lng:-87.6298};let r=0;this.simTimer=window.setInterval(()=>{r+=.15;const n=this.averager.push({lat:s.lat+Math.sin(r)*35e-5+(Math.random()-.5)*5e-5,lng:s.lng+Math.cos(r*.8)*35e-5+(Math.random()-.5)*5e-5,accuracy:8+Math.random()*12}),a=this.averager.average();a&&this.emit(a,n)},S.GPS_SAMPLE_MS)}emit(e,s){for(const r of this.listeners)r(e,s)}stop(){this.watchId!=null&&(navigator.geolocation.clearWatch(this.watchId),this.watchId=null),this.simTimer!=null&&(clearInterval(this.simTimer),this.simTimer=null)}}const qe=async t=>{let e=await g.getReveal();async function s(){var r;t.innerHTML=await b(`
      <div class="space-y-10">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Endgame</p>
          <h1 class="font-display text-3xl font-bold sm:text-4xl">Grand reveal</h1>
          <p class="max-w-xl text-sm text-mist">
            Top 3 and bottom 3 both win. Badges use rarity-weighted tag scores
            (weights in <code class="text-flame">CONFIG.RARITY_BADGE_WEIGHT</code>).
          </p>
        </div>
        ${e.revealed?`
            <section class="space-y-4">
              <h2 class="font-display text-xl font-bold">Net value board</h2>
              <ul class="space-y-2">
                ${e.guests.map((n,a)=>{const i=e.top3.includes(n.guest.id),o=e.bottom3.includes(n.guest.id);return`
                    <li class="animate-rise flex items-center gap-3 rounded-xl border border-white/10 bg-bark/70 px-4 py-3"
                      style="animation-delay:${a*35}ms">
                      <span class="w-8 font-display text-lg font-bold text-mist">${a+1}</span>
                      <div class="h-10 w-10 overflow-hidden rounded-full bg-night">
                        ${n.guest.selfieDataUrl?`<img src="${n.guest.selfieDataUrl}" alt="" class="h-full w-full object-cover" />`:'<div class="flex h-full items-center justify-center text-xs text-mist">?</div>'}
                      </div>
                      <div class="min-w-0 flex-1">
                        <p class="truncate font-semibold">${f(n.guest.handle)}</p>
                        <p class="text-xs text-mist">
                          ${i?'<span class="text-treat">Top prize · </span>':""}
                          ${o?'<span class="text-flame">Biggest loser prize · </span>':""}
                          ${n.bagItems.length} items
                        </p>
                      </div>
                      <span class="font-display text-lg font-bold ${n.netValue>=0?"text-treat":"text-trick"}">${n.netValue>0?`+${n.netValue}`:n.netValue}</span>
                    </li>`}).join("")}
              </ul>
            </section>
            <section class="space-y-4">
              <h2 class="font-display text-xl font-bold">Badges</h2>
              <div class="grid gap-3 sm:grid-cols-2">
                ${e.badges.map(n=>{const a=e.guests.find(i=>i.guest.id===n.winnerId);return`
                    <div class="rounded-xl border border-white/10 bg-bark/60 px-4 py-3">
                      <p class="text-xs uppercase tracking-wider text-ember">${f(n.label)}</p>
                      <p class="font-display text-lg font-bold">${f((a==null?void 0:a.guest.handle)??"—")}</p>
                      <p class="text-xs text-mist">Score ${n.score}</p>
                    </div>`}).join("")}
              </div>
            </section>`:`<div class="space-y-4 rounded-2xl border border-dashed border-ember/40 bg-bark/50 p-6 text-center">
                <p class="font-display text-xl font-bold">Scores hidden until reveal</p>
                <p class="text-sm text-mist">Admin can force the reveal for the POC.</p>
                <button type="button" id="btn-reveal" class="rounded-xl bg-ember px-6 py-3 font-semibold text-night hover:bg-flame">
                  Trigger reveal (admin)
                </button>
              </div>`}
        <a href="/admin" class="inline-block text-sm text-flame">Admin dashboard →</a>
      </div>
    `),(r=t.querySelector("#btn-reveal"))==null||r.addEventListener("click",async()=>{e=await g.triggerReveal(),await s()})}await s()},Ve=async t=>{const e=await g.getCurrentGuest();if(!e){t.innerHTML=await b(`
      <div class="space-y-4 text-center">
        <h1 class="font-display text-2xl font-bold">Hunt locked</h1>
        <p class="text-sm text-mist">Prime at check-in first.</p>
        <a href="/register" class="text-flame">Register →</a>
      </div>
    `);return}const s=e,r=await g.getHuntChips();let n=await g.getHuntProgress(),a=null,i="";const o=()=>{a==null||a.stop(),a=null};async function l(){var u,M;const d=r.find(h=>h.order===((n==null?void 0:n.foundChipIds.length)??0)+1)??null,c=(n==null?void 0:n.completedAt)!=null;t.innerHTML=await b(`
      <div class="space-y-8">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Game 2</p>
          <h1 class="font-display text-3xl font-bold">Themed scavenger hunt</h1>
          <p class="max-w-xl text-sm text-mist">
            Outdoor chips use GPS hot/cold with a running average of the last
            <strong class="text-bone">${S.GPS_WINDOW_SIZE}</strong> readings
            (<code class="text-flame">GpsAverager</code>). Indoor chips are clue-only.
          </p>
        </div>

        ${n?`<p class="text-sm text-mist">Progress: ${n.foundChipIds.length} / ${r.length}${c?' <span class="text-treat">· Complete!</span>':""}</p>`:'<button type="button" id="btn-start" class="rounded-xl bg-ember px-5 py-3 font-semibold text-night hover:bg-flame">Start hunt</button>'}

        ${c?`<div class="rounded-2xl border border-treat/30 bg-treat/10 p-6 text-center">
                <p class="font-display text-2xl font-bold">You finished the hunt</p>
                <p class="mt-2 text-sm text-mist">Progress stored in IndexedDB · sync stub in Admin.</p>
              </div>`:d&&n?`<div class="space-y-5 rounded-2xl border border-white/10 bg-bark/70 p-5">
                  <div>
                    <p class="text-xs uppercase tracking-wider text-ember">
                      Clue ${d.order}${d.hotCold?" · Outdoor":" · Indoor"}
                    </p>
                    <h2 class="mt-1 font-display text-2xl font-bold">${f(d.title)}</h2>
                    <p class="mt-3 text-base leading-relaxed text-mist">${f(d.clue)}</p>
                  </div>
                  <div id="hotcold"></div>
                  <button type="button" id="btn-tap" class="w-full rounded-xl bg-ember py-3 font-semibold text-night hover:bg-flame">
                    Simulate NFC tap
                  </button>
                  ${i?`<p class="text-sm text-trick">${f(i)}</p>`:""}
                </div>`:""}

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Chip map (demo)</h2>
          <ul class="space-y-2">
            ${r.map(h=>{const w=n==null?void 0:n.foundChipIds.includes(h.id);return`
                <li class="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3 text-sm">
                  <span class="${w?"text-treat":"text-mist"}">${h.order}. ${f(h.title)}</span>
                  <span class="text-xs text-mist/70">${h.hotCold?"GPS":"Clue"} · ${w?"Found":"Hidden"}</span>
                </li>`}).join("")}
          </ul>
        </section>
      </div>
    `,{guest:s}),(u=t.querySelector("#btn-start"))==null||u.addEventListener("click",async()=>{n=await g.startHunt(s.id),await l()}),(M=t.querySelector("#btn-tap"))==null||M.addEventListener("click",async()=>{if(d)try{i="",n=await g.findChip(d.id),await l()}catch(h){i=h instanceof Error?h.message:"Find failed",await l()}});const p=t.querySelector("#hotcold");if(p&&d)if(!d.hotCold)p.innerHTML=`
          <p class="rounded-xl border border-white/10 bg-bark/60 px-4 py-3 text-sm text-mist">
            Indoor chip — no proximity meter. Follow the clue, then simulate the NFC tap.
          </p>`;else{a==null||a.stop(),a=new Ue(S.GPS_WINDOW_SIZE);const h={lat:d.lat,lng:d.lng};p.innerHTML=`
          <div class="space-y-3 rounded-2xl border border-white/10 bg-bark/60 p-4">
            <div class="flex items-center justify-between gap-2">
              <p class="text-sm font-medium">Hot / cold · window ${S.GPS_WINDOW_SIZE}</p>
              <span id="gps-mode" class="text-xs text-mist">Starting GPS…</span>
            </div>
            <div class="h-3 overflow-hidden rounded-full bg-night">
              <div id="prox-bar" class="h-full w-[8%] rounded-full bg-flame/80 transition-[width] duration-200"></div>
            </div>
            <p id="prox-label" class="text-sm font-semibold text-mist">Acquiring…</p>
            <p id="gps-debug" class="font-mono text-[11px] text-mist/70"></p>
          </div>`;const w=p.querySelector("#prox-bar"),I=p.querySelector("#prox-label"),pe=p.querySelector("#gps-debug"),Z=p.querySelector("#gps-mode"),O="geolocation"in navigator;Z.textContent=O?"Live GPS (+ sim fallback)":"Simulated walk",a.start({simulate:!O,target:h}),O&&window.setTimeout(()=>{a&&a.averagerInstance.count===0&&(Z.textContent="Simulated (no GPS fix)",a.stop(),a.start({simulate:!0,target:h}))},2500),a.onUpdate(R=>{const Q=ue.distanceMeters(R,h),D=Math.max(0,Math.min(1,1-Q/80));w.style.width=`${Math.max(6,D*100)}%`;const B=D>.7;w.className=`h-full rounded-full transition-[width] duration-200 ${B?"animate-geiger bg-ember":"bg-flame/80"}`,I.className=`text-sm font-semibold ${B?"text-ember":"text-mist"}`,I.textContent=D<.25?"Ice cold":D<.5?"Cool":D<.75?"Warm":"BURNING — tap when you find the tag",pe.textContent=`avg lat ${R.lat.toFixed(5)}, lng ${R.lng.toFixed(5)} · ~${Q.toFixed(0)}m · n=${a.averagerInstance.count}`,B&&navigator.vibrate&&navigator.vibrate(40)})}}return await l(),o},ze=async t=>{const[e,s,r,n]=await Promise.all([g.getActivity(),g.getCatalog(),g.getHouses(),g.getHuntChips()]);let a="";async function i(){var l,d;const o=await g.getActivity();t.innerHTML=await b(`
      <div class="space-y-10">
        <div class="space-y-2">
          <p class="text-xs font-semibold uppercase tracking-[0.2em] text-ember">Admin</p>
          <h1 class="font-display text-3xl font-bold">Night desk</h1>
          <p class="text-sm text-mist">Stub dashboard — no real DB. GPS window = ${S.GPS_WINDOW_SIZE}.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <button type="button" id="btn-sync" class="rounded-xl bg-ember px-4 py-2 text-sm font-semibold text-night hover:bg-flame">Opportunistic sync</button>
          <a href="/reveal" class="rounded-xl border border-white/15 px-4 py-2 text-sm font-semibold">Reveal controls</a>
          <button type="button" id="btn-reset" class="rounded-xl border border-trick/40 px-4 py-2 text-sm font-semibold text-trick">Reset demo</button>
        </div>
        ${a?`<p class="text-sm text-treat">${f(a)}</p>`:""}

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Live activity</h2>
          ${o.length===0?'<p class="text-sm text-mist">Quiet so far — register or scan to populate.</p>':`<ul class="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-white/10 bg-bark/50 p-3">
                  ${o.map(c=>`
                    <li class="flex gap-3 text-sm">
                      <span class="shrink-0 text-xs text-mist">${new Date(c.at).toLocaleTimeString()}</span>
                      <span>${f(c.message)}</span>
                    </li>`).join("")}
                </ul>`}
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">House chip URLs</h2>
          <ul class="space-y-2 text-sm">
            ${r.map(c=>`
              <li class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 px-3 py-2">
                <span>${f(c.name)}</span>
                <code class="text-xs text-flame">/house/${c.id}</code>
              </li>`).join("")}
          </ul>
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Hunt chips</h2>
          <ul class="space-y-2 text-sm">
            ${n.map(c=>`
              <li class="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 px-3 py-2">
                <span>${c.order}. ${f(c.title)}</span>
                <span class="text-xs text-mist">${c.hotCold?`GPS · window ${S.GPS_WINDOW_SIZE}`:"Indoor clue"}</span>
              </li>`).join("")}
          </ul>
        </section>

        <section class="space-y-3">
          <h2 class="font-display text-lg font-bold">Item catalog (${s.length})</h2>
          <div class="overflow-x-auto rounded-xl border border-white/10">
            <table class="w-full min-w-[640px] text-left text-sm">
              <thead class="bg-bark text-xs uppercase tracking-wider text-mist">
                <tr>
                  <th class="px-3 py-2">Name</th>
                  <th class="px-3 py-2">Type</th>
                  <th class="px-3 py-2">Rarity</th>
                  <th class="px-3 py-2">Value</th>
                  <th class="px-3 py-2">Tags</th>
                </tr>
              </thead>
              <tbody>
                ${s.map(c=>`
                  <tr class="border-t border-white/5">
                    <td class="px-3 py-2">${f(c.name)}</td>
                    <td class="px-3 py-2 capitalize text-mist">${c.type}</td>
                    <td class="px-3 py-2 capitalize text-mist">${c.rarity}</td>
                    <td class="px-3 py-2 text-mist">${c.value}</td>
                    <td class="px-3 py-2 text-mist">${c.tags.join(", ")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `),(l=t.querySelector("#btn-sync"))==null||l.addEventListener("click",async()=>{const c=await g.syncBag();a=`Synced at ${new Date(c.syncedAt).toLocaleTimeString()} (stub)`,await i()}),(d=t.querySelector("#btn-reset"))==null||d.addEventListener("click",async()=>{confirm("Reset all demo IndexedDB data?")&&(await g.resetDemo(),L("/"))})}await i()};ye({immediate:!0});$("/",We);$("/register",je);$("/trick",_e);$("/house/:houseId",Ne);$("/bag",Fe);$("/reveal",qe);$("/hunt",Ve);$("/admin",ze);we();
