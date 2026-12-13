(()=>{
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement,set=v=>root.dataset.theme=v;try{set(localStorage.getItem('theme')||'dark')}catch{set('dark')}
$('#theme').onclick=()=>{const v=root.dataset.theme==='light'?'dark':'light';const go=()=>set(v);document.startViewTransition&&!calm?document.startViewTransition(go):go();try{localStorage.setItem('theme',v)}catch{}};
const tick=()=>$('#clock').textContent='WITA '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Makassar',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,10000);
$('#year').textContent=new Date().getFullYear();
const bar=()=>{const h=root;$('#bar').style.transform=`scaleX(${h.scrollTop/(h.scrollHeight-innerHeight||1)})`};addEventListener('scroll',bar,{passive:true});bar();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$$('.heading,.portal,.contact h2,.chips').forEach((e,i)=>{if(calm)return;e.classList.add('rv');e.style.transitionDelay=(e.matches('.portal')?i%4*.1:0)+'s';io.observe(e)});
if(!calm&&matchMedia('(pointer:fine)').matches){
addEventListener('pointermove',e=>{$('#glow').style.left=e.clientX+'px';$('#glow').style.top=e.clientY+'px'});
$$('.mag').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.x-r.width/2)*.2}px ${(e.clientY-r.y-r.height/2)*.3}px`};b.onpointerleave=()=>b.style.translate=''})}
})();
