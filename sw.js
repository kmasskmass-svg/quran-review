// تعاهُد: حفظ التطبيق في الجهاز ليعمل دون اتصال. (1.96)
// الشبكة أولًا: إذا وُجد اتصال جُلبت أحدث نسخة وحُفظت، وإذا انقطع فُتحت المحفوظة.
const C='taahud-v1',CX='taahud-asr';
const CORE=['app.html','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==CX).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 // مكتبة نموذج التلاوة وملفات onnxruntime: من المحفوظ أولًا، لتعمل بلا إنترنت
 if(u.host==='cdn.jsdelivr.net'&&/@huggingface\/transformers|onnxruntime-web/.test(u.pathname)){e.respondWith(caches.open(CX).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
 if(u.origin!==location.origin)return;
 // ملف النموذج الكبير يحفظه التطبيق بنفسه، فلا نكرره هنا
 if(u.pathname.includes('/models/'))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok&&!u.pathname.endsWith('version.json')){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('app.html'):Response.error()))))});
