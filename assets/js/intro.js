(()=>{
const intro=document.getElementById('intro');if(!intro)return;
const root=document.documentElement;
if(root.classList.contains('seen')||matchMedia('(prefers-reduced-motion: reduce)').matches){intro.remove();return}
const DURATION=2600,edge=document.getElementById('edge'),slices=[...intro.querySelectorAll('.slice')],start=performance.now();
const rand=n=>(Math.random()-.5)*n;let timer;
function frame(){
  const p=Math.min(1,(performance.now()-start)/DURATION),x=10+p*640;
  // jagged edge of the white fill
  const pts=[0,20,40,60,80,100,120].map((y,i)=>(x+(p<1?rand(20)+(i%2?22:-22):40))+','+y);
  edge.setAttribute('points','0,0 '+pts.join(' ')+' 0,120');
  // horizontal slices that jump sideways
  slices.forEach((g,i)=>{const on=p<1&&Math.random()<.55,r=document.querySelector('#b'+i+' rect');
    r.setAttribute('y',Math.random()*100);r.setAttribute('height',on?4+Math.random()*16:0);
    g.lastElementChild.setAttribute('transform','translate('+rand(46)+' 0)')});
  if(p===1){clearInterval(timer);setTimeout(done,350)}
}
function done(){clearInterval(timer);intro.classList.add('out');try{sessionStorage.setItem('seen','1')}catch{}setTimeout(()=>intro.remove(),850)}
intro.onclick=done;timer=setInterval(frame,75);frame();
})();
