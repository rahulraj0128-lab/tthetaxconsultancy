try{if(!sessionStorage.src)sessionStorage.src=new URLSearchParams(location.search).get('utm_source')||(document.referrer?new URL(document.referrer).hostname:'direct')}catch(e){}
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('.menu').onclick=()=>$('nav').classList.toggle('open');
const box=$('dialog');
$$('.js-open').forEach(b=>b.onclick=()=>{if(b.dataset.service)box.querySelector('select').value=b.dataset.service;box.showModal();});
$('.x').onclick=()=>box.close();
// Google Sheet ka Web App URL yahan paste karein (LEAD-SETUP.txt dekhein)
const LEAD_URL='';
$$('form.enquiry').forEach(f=>{
  const tel=f.querySelector('[name=phone]');
  tel.oninput=()=>tel.setCustomValidity('');
  f.onsubmit=e=>{e.preventDefault();
    const d=new FormData(f),num=d.get('phone').replace(/\D/g,'');
    if(num.length<10||num.length>12){tel.setCustomValidity('Please enter a valid phone number');tel.reportValidity();return;}
    if(LEAD_URL)fetch(LEAD_URL,{method:'POST',mode:'no-cors',keepalive:true,body:new URLSearchParams([...d,['page',location.pathname+' | source: '+(sessionStorage.src||'direct')]])}).catch(()=>{});
    location.href='https://wa.me/919821212141?text='+encodeURIComponent(`Hello The Tax Consultancy,\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nService: ${d.get('service')}\nRequirement: ${d.get('message')||'-'}`);
  };
});
$$('[data-who]').forEach(b=>b.onclick=()=>{$$('[data-who]').forEach(x=>x.setAttribute('aria-pressed',x===b));$$('[data-pick]').forEach(p=>p.hidden=p.dataset.pick!==b.dataset.who);});
const find=$('#find');
if(find)find.oninput=()=>{const q=find.value.trim().toLowerCase();let any=false;$$('.group').forEach(g=>{let n=0;g.querySelectorAll('.svc').forEach(c=>{c.hidden=!(c.textContent+g.querySelector('h2').textContent).toLowerCase().includes(q);if(!c.hidden)n++;});g.hidden=!n;if(n)any=true;});$('#none').hidden=any;};
addEventListener('scroll',()=>{const h=document.documentElement;$('.bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%';},{passive:true});
if('IntersectionObserver' in window&&!still){
  const io=new IntersectionObserver(l=>l.forEach(x=>{if(!x.isIntersecting)return;const el=x.target;io.unobserve(el);el.classList.add('seen');setTimeout(()=>el.classList.remove('reveal','seen'),800);
    const c=el.querySelector('[data-count]');if(c){let i=0;const t=setInterval(()=>{c.textContent=++i;if(i>=c.dataset.count)clearInterval(t);},60);}}),{threshold:.1});
  $$('.sec h2,.card,.area,.timeline li,.stats>div,.photo').forEach(el=>{el.classList.add('reveal');io.observe(el);});
}

const up=document.createElement('button');up.className='up';up.textContent='↑';up.setAttribute('aria-label','Back to top');up.hidden=true;document.body.append(up);
up.onclick=()=>scrollTo({top:0});addEventListener('scroll',()=>up.hidden=scrollY<500,{passive:true});
if(matchMedia('(hover: hover)').matches&&!still)$$('.card').forEach(c=>{
  c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');
    c.style.transform=`perspective(900px) rotateX(${(.5-y/r.height)*6}deg) rotateY(${(x/r.width-.5)*6}deg) translateY(-6px)`;};
  c.onpointerleave=()=>c.style.transform='';});
const hero=$('.hero');
if(hero&&!still){
  hero.insertAdjacentHTML('beforeend','<span class="orb"></span><span class="orb"></span>');
  if(!hero.classList.contains('small')){
    const s=document.createElement('div');s.className='slides';
    s.innerHTML=[6928997,4872025,7857542].map(i=>`<i style="background-image:url(https://images.pexels.com/photos/${i}/pexels-photo-${i}.jpeg?auto=compress&w=1600)"></i>`).join('');
    hero.append(s);let n=0;const all=s.children;all[0].className='on';
    setInterval(()=>{all[n].className='';n=(n+1)%all.length;all[n].className='on';},5500);
  }
}

$$('.js-pick').forEach(b=>b.onclick=()=>{$$('.js-pick').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#send select').value=b.dataset.service;$('#send').scrollIntoView({block:'nearest'});$('#send input').focus({preventScroll:true});});

$$('.drop').forEach(d=>{d.addEventListener('click',e=>{if(e.target.closest('.mega a')){d.classList.add('shut');document.activeElement.blur();$('nav').classList.remove('open');}});d.addEventListener('mouseleave',()=>d.classList.remove('shut'));});

document.body.insertAdjacentHTML('beforeend','<div class="mbar"><a href="tel:9821212141">Call</a><a href="https://wa.me/919821212141">WhatsApp</a><button>Enquire now</button></div>');
$('.mbar button').onclick=()=>box.showModal();

$$('.svc').forEach(c=>c.addEventListener('click',e=>{if(!e.target.closest('a,button,details'))location.href=c.querySelector('.more').href;}));

$$('.yr').forEach(y=>y.textContent=new Date().getFullYear());

const track=$('.slider .move');
if(track){
  const go=dir=>{const step=track.firstElementChild.offsetWidth+16,half=track.scrollWidth/2;
    if(dir>0&&track.scrollLeft>=half)track.scrollLeft-=half;
    if(dir<0&&track.scrollLeft<step)track.scrollLeft+=half;
    track.scrollBy({left:dir*step,behavior:still?'auto':'smooth'});};
  $('.prev').onclick=()=>go(-1);$('.next').onclick=()=>go(1);
  if(!still)setInterval(()=>{if(!$('.slider').matches(':hover,:focus-within'))go(1);},3000);
}
