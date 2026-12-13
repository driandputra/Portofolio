(()=>{
const box=document.querySelector('#tools');if(!box)return;
const all=s=>[...box.querySelectorAll(s)],cards=all('.sk'),groups=all('.sk-group'),tabs=all('.sk-tabs button');
const search=box.querySelector('.sk-search'),none=box.querySelector('.sk-none');let filter='all';

/* Icons: put assets/icons/<name>.png (or .svg .webp .jpg). Until then the initials show. */
const found={};
const find=name=>found[name]||(found[name]=['png','svg','webp','jpg'].reduce((p,ext)=>p.then(src=>src||new Promise(ok=>{
  const i=new Image(),u=`assets/icons/${name}.${ext}`;i.onload=()=>ok(u);i.onerror=()=>ok('');i.src=u})),Promise.resolve('')));
all('.sk-ico').forEach(el=>find(el.dataset.icon).then(src=>{if(!src)return;const i=new Image();i.src=src;i.alt='';el.replaceChildren(i);el.classList.add('has')}));

function apply(){
  const q=search.value.trim().toLowerCase();let total=0;
  groups.forEach(g=>{let n=0;const inTab=filter==='all'||filter===g.dataset.g;
    g.querySelectorAll('.sk').forEach(c=>{const show=inTab&&c.dataset.name.includes(q);c.hidden=!show;if(show)n++});
    g.hidden=!n;total+=n});
  none.hidden=total>0;
}
tabs.forEach(b=>b.onclick=()=>{filter=b.dataset.f;tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));apply();
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)cards.filter(c=>!c.hidden).forEach((c,i)=>c.animate([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:400,delay:Math.min(i,20)*25,fill:'backwards'}))});
search.oninput=apply;
cards.forEach(c=>c.onpointermove=e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')});
})();
