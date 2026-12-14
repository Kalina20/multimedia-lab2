
const slides = [...document.querySelectorAll('.slide')];
let current = 0;
const counter = document.getElementById('counter');
function show(index){
  current = Math.max(0, Math.min(index, slides.length - 1));
  slides.forEach((s,i)=>s.classList.toggle('active', i===current));
  counter.textContent = `${current+1} / ${slides.length}`;
  history.replaceState(null, '', `#slide-${current+1}`);
}
document.getElementById('prev').addEventListener('click',()=>show(current-1));
document.getElementById('next').addEventListener('click',()=>show(current+1));
document.getElementById('fullscreen').addEventListener('click',()=>{
  if(!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
});
document.addEventListener('keydown',e=>{
  if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();show(current+1);}
  if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(current-1);}
  if(e.key==='Home')show(0);
  if(e.key==='End')show(slides.length-1);
});
const initial = Number((location.hash.match(/slide-(\d+)/)||[])[1]||1)-1;
show(initial);
