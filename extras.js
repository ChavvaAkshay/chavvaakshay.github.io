(()=>{
const q=s=>document.querySelector(s),all=s=>document.querySelectorAll(s),menu=q('#menu'),nav=q('#links'),viewer=q('#viewer'),content=q('#content')
function toggle(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);menu.textContent=open?'Close ×':'Menu ☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
function open(title,cls=''){viewer.className=cls;q('#caption').textContent=title;content.replaceChildren();viewer.showModal();viewer.scrollTop=0}
q('#close').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer&&e.clientX<viewer.getBoundingClientRect().left)viewer.close()}
all('.resume').forEach(b=>b.onclick=()=>{open('Akshay Chavva · Résumé','paper');const img=new Image();img.alt='Akshay Chavva, DevOps résumé. Download the accessible text PDF using the button above.';img.src='resume.png';content.append(q('footer [download]').cloneNode(true),img)})
all('.shot').forEach(s=>{s.setAttribute('role','button');s.setAttribute('aria-label','Expand screenshot. Use arrow keys to browse.');s.onclick=()=>{open(s.firstElementChild.alt);content.append(s.firstElementChild.cloneNode(true))};s.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();s.click()}})})
const flows=[
[['API Gateway','The browser sends a quiz action with a Cognito token. API Gateway checks the token before passing the request to Lambda.'],['Lambda','FastAPI runs the Python scoring rules, checks level access and returns the next question.'],['DynamoDB','A progress record stores the student’s attempt history and current round.'],['Bedrock','An optional request turns topic and skill counts into a revision plan. Python controls the score.']],
[['EC2','Flask checks the task and saves it in DynamoDB. A separate SES request handles account verification.'],['Scheduler','EventBridge Scheduler creates a one-time event for each future reminder.'],['Lambda','The worker checks the current record to avoid reminding the user about a completed or deleted task.'],['SNS','The worker publishes the reminder for delivery to a confirmed subscriber.']]]
all('.arch').forEach(b=>b.onclick=()=>{open(b.closest('article').querySelector('h3').textContent+' · Request flow','map');content.innerHTML='<div class="nodes"></div><p id="explain" aria-live="polite"></p>';flows[b.dataset.app].forEach(([name,desc],i)=>{let node=document.createElement('button');node.textContent=(i+1)+'. '+name;node.onclick=()=>{all('.nodes button').forEach(x=>x.setAttribute('aria-pressed',String(x===node)));q('#explain').textContent=desc};q('.nodes').append(node);if(!i)node.click()})})
q('#message').onsubmit=e=>{e.preventDefault();let data=new FormData(e.currentTarget);location.href=q('.mail').href+'?subject='+encodeURIComponent('Portfolio enquiry from '+data.get('sender'))+'&body='+encodeURIComponent(data.get('note')+'\n\n'+data.get('sender'))}
fetch('https://api.github.com/users/ChavvaAkshay/repos?sort=pushed&per_page=3',{referrerPolicy:'no-referrer'}).then(r=>r.json()).then(rows=>{if(!Array.isArray(rows))return;for(const r of rows){let link=document.createElement('a');link.className='repo';link.href='https://github.com/ChavvaAkshay/'+encodeURIComponent(r.name);link.textContent=r.name+' · '+new Date(r.pushed_at).toLocaleDateString('en-GB')+' ↗';q('#activity').append(link)}}).catch(()=>{})
})()
