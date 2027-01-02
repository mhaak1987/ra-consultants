/* Keeps a copy of the page on the phone, so it opens without internet. Holds only the page itself, never client details. */
var V="270102144034",C="ra-"+V,Q="?v="+V,L=["config.js"+Q,"app.js"+Q,"auth.js"+Q,"manifest.webmanifest","icon-192.png","logo.png","mark.png"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){
  return fetch("./",{cache:"reload"}).then(function(r){return r.clone().text().then(function(t){
   if(!r.ok||t.indexOf("app.js"+Q)<0)throw new Error("page and copy differ");   // the site is mid-update: try again on the next visit
   return c.put("./",r)})}).then(function(){return c.addAll(L)})}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf("ra-")===0&&n!==C}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
 var q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
 if(q.mode==="navigate"){                                                     // newest page first; the copy only when there is no answer in 5 seconds
  e.respondWith(new Promise(function(ok){var done=0,copy=function(){return caches.match("./",{cacheName:C})};
   var t=setTimeout(function(){copy().then(function(r){if(r&&!done){done=1;ok(r)}})},5000);
   fetch(q).then(function(r){clearTimeout(t);if(!done){done=1;ok(r)}},function(){clearTimeout(t);if(!done)copy().then(function(r){done=1;ok(r||Response.error())})})}));return}
 if(/\/urdu\.woff2$/.test(u.pathname)){e.respondWith(caches.match(q,{cacheName:C}).then(function(r){return r||fetch(q).then(function(n){if(n.ok){var k=n.clone();caches.open(C).then(function(c){c.put(q,k)})}return n})}));return} // kept once a banker has used Urdu
 e.respondWith(caches.match(q,{cacheName:C}).then(function(r){return r||fetch(q)}))});
