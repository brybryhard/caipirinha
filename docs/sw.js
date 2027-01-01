// Caipirinha offline: the app itself is kept on the phone; lessons are kept when "Save offline" is tapped
const SHELL='caipirinha-shell-8b3957a579',LESSONS='caipirinha-lessons',FILES=["./", "logo.png", "manifest.webmanifest", "icon-180.png", "icon-192.png", "data/lessons.json", "data/quiz.json", "data/tests.json", "data/intake.json", "data/verbs.json", "data/songs.json"];
self.addEventListener('install',e=>e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('caipirinha-shell-')&&n!==SHELL).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  if(/\/(track-\d+\.(mp3|json)|words-\w+\.mp3)$/.test(u.pathname))e.respondWith(lesson(r));
  else e.respondWith(app(r));
});
async function app(r){
  const c=await caches.open(SHELL);
  return await c.match(r.mode==='navigate'?'./':r,{ignoreSearch:true})||fetch(r);
}
// the saved copy of this version first, then the internet, then any older saved copy
async function lesson(r){
  const c=await caches.open(LESSONS),hit=await c.match(r.url);
  if(hit)return part(r,hit);
  try{return await fetch(r)}catch(x){const old=await c.match(r.url,{ignoreSearch:true});if(old)return part(r,old);throw x}
}
async function part(r,hit){
  const m=/^bytes=(\d+)-(\d*)$/.exec(r.headers.get('range')||'');if(!m)return hit;
  const b=await hit.blob(),s=+m[1],n=m[2]?Math.min(+m[2],b.size-1):b.size-1;
  return new Response(b.slice(s,n+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':`bytes ${s}-${n}/${b.size}`,'Content-Length':n-s+1,'Accept-Ranges':'bytes'}});
}
