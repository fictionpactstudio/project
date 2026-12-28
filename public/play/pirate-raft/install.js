const button=document.getElementById('install'),help=document.getElementById('install-help'),bar=document.getElementById('install-bar');
const installed=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
const dismissalKey='pirate-raft.install-bar-dismissed.v1';
let prompt,playing=false,dismissed=false;
try{dismissed=localStorage.getItem(dismissalKey)==='true';}catch{}
const refreshBar=()=>{bar.hidden=installed()||dismissed||playing;};
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
document.getElementById('install-instructions').textContent=ios?'In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.':'Open your browser menu and choose Install app or Add to Home Screen. If this is an in-app browser, open the page in Chrome or Safari first.';
refreshBar();
document.getElementById('dismiss-install').addEventListener('click',()=>{dismissed=true;try{localStorage.setItem(dismissalKey,'true');}catch{}refreshBar();});
const frame=document.getElementById('game');
function attachPlay(){try{frame.contentDocument?.getElementById('boot-start')?.addEventListener('click',()=>{playing=true;refreshBar();},{once:true});}catch{}}
frame.addEventListener('load',attachPlay);attachPlay();
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;refreshBar();});
window.addEventListener('appinstalled',()=>{prompt=null;bar.hidden=true;help.close();});
button.addEventListener('click',async()=>{
  if(prompt){const event=prompt;prompt=null;try{await event.prompt();const result=await event.userChoice;if(result.outcome==='accepted')bar.hidden=true;return;}catch{}}
  help.showModal();
});
// Installation and caching continue quietly, without persistent game chrome.
if('serviceWorker' in navigator){
  const controlled=Boolean(navigator.serviceWorker.controller);let refreshing=false;
  navigator.serviceWorker.addEventListener('message',event=>{if(event.data?.type==='CAN_UPDATE')event.ports[0]?.postMessage({safe:!playing});});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!playing&&(controlled||refreshing))location.reload();});
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(registration=>{
    const apply=()=>{if(registration.waiting&&navigator.serviceWorker.controller&&!playing){refreshing=true;registration.waiting.postMessage({type:'ACTIVATE_UPDATE'});}};
    registration.addEventListener('updatefound',()=>{const worker=registration.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')apply();});});
    window.addEventListener('focus',apply);document.addEventListener('visibilitychange',()=>{if(!document.hidden)apply();});
    apply();registration.update().catch(()=>{});
  }).catch(()=>{});
}
