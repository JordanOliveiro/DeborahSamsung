const model=document.querySelector('#model');
const status=document.querySelector('#status');
const stop=document.querySelector('#stop');
const views={front:'0deg 90deg 105%',side:'90deg 90deg 105%',top:'0deg 0deg 120%',back:'180deg 90deg 105%',perspective:'0deg 75deg 105%'};
let active=null,ready=false;
const buttons=(selector)=>[...document.querySelectorAll(selector)];
function select(selector,chosen){buttons(selector).forEach(b=>b.setAttribute('aria-pressed',String(b===chosen)));}
function resetAnimation(){if(!ready)return;model.pause();if(active){model.currentTime=0;}active=null;select('[data-animation]',null);stop.disabled=true;}
function camera(name){model.cameraOrbit=views[name];model.fieldOfView='35deg';document.querySelector('#viewLabel').textContent=name[0].toUpperCase()+name.slice(1);}
model.addEventListener('progress',e=>{document.querySelector('#bar').style.width=`${100*e.detail.totalProgress}%`;document.querySelector('.progress').hidden=e.detail.totalProgress===1;});
model.addEventListener('load',()=>{ready=true;model.variantName='V2';status.textContent='Ready to explore';document.querySelector('.progress').hidden=true;});
model.addEventListener('error',()=>{status.textContent='Model could not load. Check your connection and product.glb.';});
buttons('[data-variant]').forEach(b=>b.addEventListener('click',()=>{if(!ready)return;if(!model.availableVariants.includes(b.dataset.variant)){status.textContent='Finish unavailable';return;}model.variantName=b.dataset.variant;select('[data-variant]',b);document.querySelector('#finishLabel').textContent=b.querySelector('strong').textContent;status.textContent=`${b.querySelector('strong').textContent} finish selected`;}));
buttons('[data-view]').forEach(b=>b.addEventListener('click',()=>{if(!ready)return;resetAnimation();camera(b.dataset.view);select('[data-view]',b);status.textContent=`${b.textContent} view`;}));
buttons('[data-animation]').forEach(b=>b.addEventListener('click',()=>{if(!ready)return;const name=b.dataset.animation;if(!model.availableAnimations.includes(name)){status.textContent='Animation unavailable';return;}resetAnimation();model.animationName=name;model.currentTime=0;active=name;select('[data-animation]',b);select('[data-view]',null);camera('perspective');if(name==='A1')model.cameraOrbit='0deg 75deg 150%';model.play({repetitions:1});stop.disabled=false;status.textContent=`Playing ${b.querySelector('strong').textContent}`;}));
model.addEventListener('finished',()=>{status.textContent='Animation complete · select to replay';});
stop.addEventListener('click',()=>{resetAnimation();camera('perspective');status.textContent='Animation stopped';});
document.querySelector('#reset').addEventListener('click',()=>{if(!ready)return;resetAnimation();camera('perspective');model.cameraTarget='auto auto auto';select('[data-view]',null);status.textContent='View reset';});
customElements.whenDefined('model-viewer').then(()=>{if(model.loaded&&!ready){ready=true;model.variantName='V2';status.textContent='Ready to explore';}});

const hotspotToggle=document.querySelector('#hotspotToggle');
function setHotspots(on){model.classList.toggle('hotspots-off',!on);hotspotToggle.setAttribute('aria-pressed',String(on));document.querySelector('#hotspotState').textContent=on?'On':'Off';document.querySelectorAll('.Hotspot').forEach(b=>{b.tabIndex=on?0:-1;});}
hotspotToggle.addEventListener('click',()=>setHotspots(hotspotToggle.getAttribute('aria-pressed')!=='true'));
setHotspots(false);
