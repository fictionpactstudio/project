const button=document.getElementById('install'),help=document.getElementById('install-help'),status=document.getElementById('offline-status');
const installed=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
let prompt;
const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
document.getElementById('install-instructions').textContent=ios?'In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.':'Open your browser menu and choose Install app or Add to Home Screen. If this is an in-app browser, open the page in Chrome or Safari first.';
button.hidden=installed();
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();prompt=event;if(!installed())button.hidden=false;});
window.addEventListener('appinstalled',()=>{prompt=null;button.hidden=true;help.close();});
button.addEventListener('click',async()=>{
  if(prompt){const event=prompt;prompt=null;try{await event.prompt();const result=await event.userChoice;if(result.outcome==='accepted')button.hidden=true;return;}catch{}}
  help.showModal();
});
if('serviceWorker' in navigator){
  status.textContent='Preparing offline play…';
  navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(async registration=>{
    const ready=()=>{status.textContent='Ready for offline play';document.getElementById('offline-help').textContent='Game files are saved for offline play. Rankings and other online services still need internet access.';};
    if(registration.active)ready();
    const watch=worker=>worker?.addEventListener('statechange',()=>{if(worker.state==='activated')ready();if(worker.state==='installed'&&registration.active)status.textContent='Update downloaded. Close all Pirate Raft windows, then reopen to use it.';if(worker.state==='redundant'&&!registration.active)status.textContent='Offline download incomplete. Keep an internet connection and reopen to retry.';});
    watch(registration.installing);registration.addEventListener('updatefound',()=>watch(registration.installing));
    if(registration.waiting)status.textContent='Update downloaded. Close all Pirate Raft windows, then reopen to use it.';
    await registration.update().catch(()=>{}); // An offline reopen can use its existing cache.
  }).catch(()=>{status.textContent='Online play available. Offline setup could not finish.';});
}
