(()=>{
const section=document.querySelector('#contact');
if(!section)return;
const EMAIL='driandputra@gmail.com';
const btn=section.querySelector('#copyMail'),status=section.querySelector('#status');
if(btn)btn.onclick=async()=>{
  try{await navigator.clipboard.writeText(EMAIL);status.textContent='Email copied ✓'}
  catch{status.textContent=EMAIL}
  btn.classList.add('done');setTimeout(()=>{btn.classList.remove('done');status.textContent=''},2200);
};
// Garis bawah judul tergambar saat bagian ini terlihat.
if('IntersectionObserver' in window){
  new IntersectionObserver(([e],o)=>{if(e.isIntersecting){section.classList.add('draw');o.disconnect()}},{threshold:.3}).observe(section);
}
})();
