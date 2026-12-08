const CACHE="maths-hub-v2";
const CORE=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",e=>{
  const r=e.request;
  if(r.method!=="GET"||new URL(r.url).origin!==self.location.origin) return;
  if(r.headers.has("range")||/\.mp4$/i.test(new URL(r.url).pathname)) return;
  if(/\/lk\/u\//.test(new URL(r.url).pathname)) return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){ const copy=res.clone(); e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)).catch(()=>{})); }
    return res;
  },()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==="navigate"?caches.match("./index.html"):undefined)).then(m=>m||Response.error())));
});
