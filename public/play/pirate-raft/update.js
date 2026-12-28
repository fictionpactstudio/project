const status=document.getElementById('status'),retry=document.getElementById('retry');
retry.onclick=()=>location.reload();
async function update(){
  if(!('serviceWorker' in navigator)){location.replace('./');return;}
  const registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
  await registration.update();
  if(registration.installing){
    const worker=registration.installing;
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{worker.removeEventListener('statechange',check);reject(Error('The download took too long.'));},180000);
      const check=()=>{if(worker.state==='installed'||worker.state==='activated'){clearTimeout(timer);worker.removeEventListener('statechange',check);resolve();}else if(worker.state==='redundant'){clearTimeout(timer);worker.removeEventListener('statechange',check);reject(Error('The download did not finish.'));}};
      worker.addEventListener('statechange',check);check();
    });
  }
  if(registration.waiting){
    await new Promise((resolve,reject)=>{
      const timer=setTimeout(()=>{navigator.serviceWorker.removeEventListener('controllerchange',changed);reject(Error('The app could not switch versions.'));},30000);
      const changed=()=>{clearTimeout(timer);navigator.serviceWorker.removeEventListener('controllerchange',changed);resolve();};
      navigator.serviceWorker.addEventListener('controllerchange',changed);
      registration.waiting.postMessage({type:'ACTIVATE_UPDATE',explicit:true});
    });
  }
  location.replace('./');
}
update().catch(error=>{status.textContent='Could not finish the update. Check your connection and try again. '+error.message;retry.hidden=false;});
