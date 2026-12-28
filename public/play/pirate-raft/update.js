const status=document.getElementById('status'),retry=document.getElementById('retry');
retry.onclick=()=>location.reload();
async function update(){
 const response=await fetch('./build.json?check='+Date.now(),{cache:'no-store'});
 if(!response.ok)throw Error('Could not check the current version.');
 const build=await response.json();
 if(!/^game\/index-[a-f0-9]{12}\.html$/.test(build.entryFile??''))throw Error('The current app is not ready.');
 // A named launch/game file bypasses legacy caches. Saved data and caches are not reset.
 if('serviceWorker' in navigator){try{
  const registration=await navigator.serviceWorker.getRegistration();
  if(registration?.scope===new URL('./',location.href).href&&registration.waiting){
   await new Promise(resolve=>{const done=()=>{clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',done);resolve();},timer=setTimeout(done,2000);navigator.serviceWorker.addEventListener('controllerchange',done);registration.waiting.postMessage({type:'ACTIVATE_UPDATE',explicit:true});});
  }else registration?.update().catch(()=>{});
 }catch{}}
 status.textContent='Opening Pirate Raft '+build.version+'…';
 location.replace(new URL('./launch.html',location.href).href);
}
update().catch(error=>{status.textContent='Could not finish the update. Check your connection and try again. '+error.message;retry.hidden=false;});
