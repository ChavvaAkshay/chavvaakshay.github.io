document.querySelectorAll('.shot').forEach((box,k)=>{
 const slides=k?[['login','Sign in'],['t1','Pinboard'],['t2','Task editor'],['t4','Reminders'],['t5','Calendar'],['t6','Insights']]:[['g1','Student login'],['g2','Planet map'],['g3','Study lab'],['g7','Quiz instructions'],['g5','Gap report']]
 let i=0;let bar=document.createElement('div');bar.className='controls';bar.innerHTML='<button aria-label="Previous screen">←</button><span aria-live="polite"></span><button aria-label="Next screen">→</button>';box.after(bar)
 box.tabIndex=0;box.setAttribute('aria-label','Use left and right arrows to browse screenshots')
 box.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(e.key==='ArrowLeft'?-1:1)}}
 let startX
 box.ontouchstart=e=>startX=e.touches[0].clientX
 box.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startX;if(Math.abs(dx)>50)show(dx<0?1:-1)}
 function show(d){
 if(d&&!stopped)box.firstElementChild.animate([{transform:'translateX('+d*20+'%) scale(.94)',opacity:.1},{transform:'none',opacity:1}],{duration:450,easing:'ease-out'})
 i=(i+d+slides.length)%slides.length;box.firstElementChild.src=slides[i][0]+'.jpg';box.firstElementChild.alt=slides[i][1];bar.children[1].textContent=(i+1)+' / '+slides.length+'   ·   '+slides[i][1]}
 bar.firstChild.onclick=()=>show(-1);bar.lastChild.onclick=()=>show(1);show(0)
})
const pause=document.querySelector('#pause')
let stopped=matchMedia('(prefers-reduced-motion:reduce)').matches
function sync(){document.body.classList.toggle('paused',stopped);pause.textContent=stopped?'▷':'Ⅱ';pause.setAttribute('aria-label',stopped?'Play animation':'Pause animation')}
pause.onclick=()=>{stopped=!stopped;sync()};sync()
const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 observer.unobserve(target);target.classList.add('visible')
 if(!stopped)target.animate([{opacity:0,transform:'translateY(42px) rotateX(12deg)'},{opacity:1,transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.75,.3,1)'})
}),{threshold:.06})
document.querySelectorAll('h2,.line,article,.cert').forEach(x=>observer.observe(x))
document.querySelector('#copy').onclick=async e=>{let b=e.currentTarget;try{await navigator.clipboard.writeText('chavvaakshay03@gmail.com');b.textContent='Copied ✓';setTimeout(()=>b.textContent='Copy email',1800)}catch{location.href=document.querySelector('.mail').href}}
let title=document.querySelector('.poster')
function fit(){let c=document.createElement('canvas').getContext('2d');c.font='100px A';title.style.fontSize=(96*innerWidth/c.measureText('PORTFOLIO').width)+'px'}
document.fonts.ready.then(fit);window.addEventListener('resize',fit)
window.addEventListener('scroll',()=>{if(!stopped)title.style.translate='0 '+scrollY*.23+'px'})
const steps=document.querySelectorAll('.stages button'),stageText=document.getElementById('stageText')
const explanations=[stageText.textContent,'Maven compiles the Spring Boot source and packages the application into a JAR.','Docker bundles the application into an image with a version tag for this build.','Helm applies the deployment chart to the local kind cluster.','Kubernetes runs the application in pods on the kind cluster.']
steps.forEach((step,i)=>step.onclick=()=>{
 steps.forEach(item=>item.setAttribute('aria-pressed',String(item===step)))
 stageText.textContent=explanations[i]
 if(!stopped)stageText.animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:300})
})
