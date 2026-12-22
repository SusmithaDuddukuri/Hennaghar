{const lw=document.getElementById('loadwarn');if(lw)lw.hidden=true}
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ls=null;try{localStorage.setItem('_t','1');localStorage.removeItem('_t');ls=localStorage}catch(e){}
const mem=(()=>{try{return JSON.parse(window.name)||{}}catch(e){return{}}})();
const sget=k=>ls?ls.getItem(k):(k in mem?mem[k]:null);
const sset=(k,v)=>{if(ls)try{ls.setItem(k,v);return}catch(e){}mem[k]=v;try{window.name=JSON.stringify(mem)}catch(e){}};
const sdel=k=>{if(ls)try{ls.removeItem(k)}catch(e){}delete mem[k];try{window.name=JSON.stringify(mem)}catch(e){}};
const rd=k=>{try{const v=ls?ls.getItem(k):null;return v!==null?v:(k in mem?mem[k]:null)}catch(e){return k in mem?mem[k]:null}};
const G=['users','session'];
const me=()=>rd('session');
const key=k=>G.includes(k)?k:k+':'+(me()||'guest');
const load=(k,d=[])=>{try{return JSON.parse(rd(key(k)))||d}catch(e){return d}};
const save=(k,v)=>{sset(key(k),JSON.stringify(v));return true};
const hash=async(p,salt)=>{const s=salt+p;try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){let h=5381;for(const c of s)h=((h*33)^c.charCodeAt(0))>>>0;return'x'+h}};
const app=()=>$('#app'),NEXT={v:'#/'},V={};
const go=h=>{if(location.hash===h)render();else location.hash=h};
const REFS=[['Mehndi.jpg','Mehndi on hands and feet, Gujarat. Photo: Yann Forget (CC BY-SA)'],['Bridal mehndi (henna) is a central wedding tradition 03.jpg','Bridal mehndi'],['Bridal mehndi (henna) is a central wedding tradition 04.jpg','Bridal mehndi, hands'],['Bridal mehndi (henna) is a central wedding tradition 06.jpg','Bridal mehndi, fingers'],['Bridal mehndi (henna) is a central wedding tradition 09.jpg','Bridal mehndi, palm'],['Bridal mehndi (henna) is a central wedding tradition 12.jpg','Bridal mehndi, wrist'],['Bridal Mehndi Designs.JPG','Bridal mehndi designs']];
const refs=n=>REFS.slice(0,n).map(r=>`<figure><img src="https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(r[0])}?width=480" alt="${esc(r[1])}" loading="lazy" onerror="this.parentNode.classList.add('off')"><figcaption>${esc(r[1])}<br><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(r[0])}" target="_blank" rel="noopener">Photographer and licence</a></figcaption></figure>`).join('');
function hdr(){const u=me(),el=$('#auth');
  if(!u){el.innerHTML='<a class="btn" href="#/signin">Sign in</a>';return}
  el.innerHTML='<span></span><button class="ghost" id="out">Sign out</button>';el.firstChild.textContent='Hi, '+((load('users',{})[u]||{}).name||u);
  $('#out').onclick=()=>{sdel('session');go('#/')}}
function render(){
  const [,r='home',a]=location.hash.slice(1).split('/');
  const need=['book','bookings'].includes(r)&&!me();
  if(need){NEXT.v=location.hash;return go('#/signin')}
  if(r==='signin'&&me())return go(NEXT.v.startsWith('#/signin')?'#/':NEXT.v);
  hdr();(V[r]||V.home)(decodeURIComponent(a||''));window.scrollTo(0,0);
  document.querySelectorAll('header nav a').forEach(x=>x.setAttribute('aria-current',x.getAttribute('href')==='#/'+r?'page':'false'));
}
V.home=()=>{app().innerHTML=`<section class="hero"><div><h1>Learn mehendi, or book someone who knows it</h1><p>Browse ${DESIGNS.length} practice designs, trace samples on the practice pad and request an artist for your event.</p><a class="btn" href="#/gallery">Browse designs</a> <a class="btn ghost" href="#/learn">Start learning</a></div><div class="art card"><img src="art/d0001.svg" alt="Bridal mehendi on the back of a hand"></div></section>
<section class="cards3"><div class="card"><h2>Browse</h2><p>Filter by style, body part and level, and save favourites.</p></div><div class="card"><h2>Learn</h2><p>Six short lessons and a practice pad with sample guides.</p></div><div class="card"><h2>Book</h2><p>Pick a design, date and time. Manage requests any time.</p></div></section>
<h2>Real henna for reference</h2><div class="refs">${refs(3)}</div><p><a href="#/real">See all reference photos</a></p>`};
V.real=()=>{app().innerHTML=`<h1>Real henna for reference</h1><p>Photos from Wikimedia Commons, loaded from the internet. Follow each link for the photographer and licence.</p><div class="refs">${refs(REFS.length)}</div>`};
let F={q:'',s:'',p:'',fav:false,pg:0};
V.gallery=()=>{
  const opt=(i,l)=>'<option value="">'+l+'</option>'+[...new Set(DESIGNS.map(d=>d[i]))].map(v=>`<option${F[i==2?'s':'p']===v?' selected':''}>${v}</option>`).join('');
  app().innerHTML=`<h1>Designs</h1><p class="bar"><input id="q" placeholder="Search by name" aria-label="Search" value="${esc(F.q)}"><select id="style" aria-label="Style">${opt(2,'All styles')}</select><select id="part" aria-label="Body part">${opt(3,'All body parts')}</select><label><input type="checkbox" id="fav"${F.fav?' checked':''}> Saved only</label></p><p id="count"></p><ul id="list" class="cards"></ul><p><button id="prev">Previous page</button> <button id="next">Next page</button></p>`;
  const draw=()=>{const f=load('fav'),q=F.q.toLowerCase();
    const r=DESIGNS.filter(d=>d[1].toLowerCase().includes(q)&&(!F.s||d[2]===F.s)&&(!F.p||d[3]===F.p)&&(!F.fav||f.includes(d[0])));
    const max=Math.max(0,Math.ceil(r.length/24)-1);F.pg=Math.min(F.pg,max);
    $('#count').textContent=r.length+' designs, page '+(F.pg+1)+' of '+(max+1);
    $('#list').innerHTML=r.slice(F.pg*24,F.pg*24+24).map(d=>`<li><a href="#/design/${d[0]}"><div class="thumb"><img src="art/d${d[0]}.svg" alt="" loading="lazy"></div>${d[1]}</a><small>${d[4]} · ₹${d[5]}</small></li>`).join('');
    $('#prev').disabled=!F.pg;$('#next').disabled=F.pg===max};
  $('#q').oninput=e=>{F.q=e.target.value;F.pg=0;draw()};$('#style').onchange=e=>{F.s=e.target.value;F.pg=0;draw()};$('#part').onchange=e=>{F.p=e.target.value;F.pg=0;draw()};$('#fav').onchange=e=>{F.fav=e.target.checked;F.pg=0;draw()};
  $('#prev').onclick=()=>{F.pg--;draw()};$('#next').onclick=()=>{F.pg++;draw()};draw()};
V.design=id=>{const i=DESIGNS.findIndex(d=>d[0]===id);if(i<0){app().innerHTML='<h1>Design not found</h1><p><a href="#/gallery">Back to designs</a></p>';return}
  const d=DESIGNS[i],pv=DESIGNS[(i+DESIGNS.length-1)%DESIGNS.length][0],nx=DESIGNS[(i+1)%DESIGNS.length][0];
  app().innerHTML=`<div class="split"><div class="art card"><img src="art/d${d[0]}.svg" alt="${esc(d[1])}"></div><div><h1>${esc(d[1])}</h1><p class="meta"><span>${d[4]}</span><span>${d[2]}</span><span>${d[3]}</span><span>₹${d[5]}</span></p><h2>How to practise it</h2><ol><li>Draw the main shape first.</li><li>Work outwards one band at a time.</li><li>Turn your hand so the line stays comfortable.</li><li>Let the paste dry fully before touching it.</li></ol><p><a class="btn" href="#/book/${d[0]}">Book this design</a> <button class="ghost" id="fv"></button></p><p><a href="#/design/${pv}">Previous design</a> | <a href="#/gallery">All designs</a> | <a href="#/design/${nx}">Next design</a></p></div></div>`;
  const b=$('#fv'),show=()=>b.textContent=load('fav').includes(id)?'Remove from saved':'Save design';
  b.onclick=()=>{const f=load('fav');save('fav',f.includes(id)?f.filter(x=>x!==id):[...f,id]);show()};show()};
V.learn=()=>{const L=[['Make and hold the cone','Fill the cone two thirds, fold it shut and squeeze with the thumb.'],['Lines and dots','Draw ten even lines, then rows of dots from large to small.'],['Paisleys','Draw a teardrop, curl the tip, then add an inner outline.'],['Flowers and leaves','Start at the centre dot and add petals in opposite pairs.'],['Mandalas','Build rings outward and keep spacing equal.'],['Bridal layout','Plan the large panels first and fill the gaps last.']];
  app().innerHTML=`<h1>Lessons</h1><p id="progress" class="meta"></p><div class="cards3">${L.map((l,k)=>`<details class="card"><summary>${l[0]}</summary><p>${l[1]}</p><button data-lesson="${k}">Mark complete</button></details>`).join('')}</div><h2>Practice pad</h2><p>Choose a sample, then trace it with your mouse, finger or stylus.</p><div id="samples" class="chips"></div><div class="padbox"><div id="guide"></div><canvas id="pad" width="600" height="840"></canvas></div><p class="bar"><label>Guide strength <input type="range" id="gs" min="0" max="100" value="35"></label><label>Brush size <input type="range" id="bs" min="1" max="10" value="3"></label><button id="clear">Clear pad</button></p>`;
  const prog=()=>{const d=load('done');$('#progress').textContent=d.length+' of 6 lessons complete';document.querySelectorAll('[data-lesson]').forEach(b=>b.textContent=d.includes(b.dataset.lesson)?'Completed (undo)':'Mark complete')};
  document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{const d=load('done'),k=b.dataset.lesson;save('done',d.includes(k)?d.filter(x=>x!==k):[...d,k]);prog()});prog();
  const show=i=>{$('#guide').innerHTML=SAMPLES[i][1];document.querySelectorAll('#samples button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i))};
  SAMPLES.forEach((s,i)=>{const b=document.createElement('button');b.className='ghost';b.textContent=s[0];b.onclick=()=>show(i);$('#samples').append(b)});
  show(0);$('#guide').style.opacity=.35;$('#gs').oninput=e=>$('#guide').style.opacity=e.target.value/100;
  const c=$('#pad'),g=c.getContext('2d');let on=false;
  const pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
  c.onpointerdown=e=>{on=true;c.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...pt(e))};
  c.onpointermove=e=>{if(on){g.lineTo(...pt(e));g.lineWidth=+$('#bs').value;g.lineCap='round';g.strokeStyle='#7a2410';g.stroke()}};
  c.onpointerup=c.onpointercancel=()=>on=false;$('#clear').onclick=()=>g.clearRect(0,0,c.width,c.height)};
V.book=id=>{
  app().innerHTML=`<h1>Book an artist</h1><form id="book" class="card narrow"><label>Your name<input name="name" required></label><label>Mobile number<input name="phone" required pattern="[6-9][0-9]{9}" title="10-digit Indian mobile number"></label><label>Date<input type="date" name="date" required></label><label>Time<select name="time"><option>10:00</option><option>13:00</option><option>16:00</option></select></label><label>Design number<input name="design" required pattern="[0-9]{4}" title="Four digits, such as 0042"></label><button>Request booking</button><p id="msg" role="status"></p></form>`;
  const f=$('#book').elements,t=new Date();t.setMinutes(t.getMinutes()-t.getTimezoneOffset());t.setDate(t.getDate()+1);
  f.date.min=t.toISOString().slice(0,10);f.name.value=(load('users',{})[me()]||{}).name||'';f.design.value=id||'0001';
  $('#book').onsubmit=e=>{e.preventDefault();const b=Object.fromEntries(new FormData(e.target)),all=load('book');
    if(!DESIGNS.some(x=>x[0]===b.design))return $('#msg').textContent='No design has that number.';
    if(all.some(x=>x.date===b.date&&x.time===b.time))return $('#msg').textContent='You already have a booking at that time.';
    save('book',[...all,b]);$('#msg').innerHTML='Booking saved. <a href="#/bookings">See My bookings</a>'}};
V.bookings=()=>{app().innerHTML='<h1>My bookings</h1><ul id="mine" class="list"></ul><p><a class="btn" href="#/book">New booking</a></p>';
  const draw=()=>{const all=load('book'),ul=$('#mine');ul.textContent=all.length?'':'No bookings yet.';
    all.forEach((b,i)=>{const li=document.createElement('li'),sp=document.createElement('span'),x=document.createElement('button');
      sp.textContent=`${b.date} ${b.time}, ${b.name}, design ${b.design}`;x.textContent='Cancel booking';x.onclick=()=>{all.splice(i,1);save('book',all);draw()};li.append(sp,x);ul.append(li)})};draw()};
V.signin=()=>{
  app().innerHTML=`<div class="card narrow"><div class="chips"><button id="tin">Sign in</button><button class="ghost" id="tup">Create account</button></div><p><button class="ghost" type="button" id="demo">Use demo account</button></p>
<form id="signin"><h1>Sign in</h1><label>Email<input type="email" name="email" required autocomplete="email"></label><label>Password<input type="password" name="password" required autocomplete="current-password"></label><button>Sign in</button></form>
<form id="signup" hidden><h1>Create account</h1><label>Your name<input name="name" required autocomplete="name"></label><label>Email<input type="email" name="email" required autocomplete="email"></label><label>Password (6 or more characters)<input type="password" name="password" required minlength="6" autocomplete="new-password"></label><button>Create account</button></form><p id="amsg" role="status"></p></div>`;
  const msg=t=>$('#amsg').textContent=t,done=()=>go(NEXT.v.startsWith('#/signin')?'#/':NEXT.v);
  const tabs=a=>{$('#signin').hidden=!a;$('#signup').hidden=a;msg('');$('#tin').className=a?'':'ghost';$('#tup').className=a?'ghost':''};
  $('#tin').onclick=()=>tabs(true);$('#tup').onclick=()=>tabs(false);
  if(!ls)msg('This browser blocks saving, so your account only lasts while this tab stays open.');
  $('#demo').onclick=async()=>{try{const us=load('users',{}),em='demo@hennaghar.test';if(!us[em]){us[em]={name:'Demo',salt:'demo',h:await hash('demo123','demo')};save('users',us)}sset('session',em);done()}catch(x){msg('Something went wrong: '+x.message)}};
  $('#signup').onsubmit=async e=>{e.preventDefault();try{const f=Object.fromEntries(new FormData(e.target)),em=f.email.trim().toLowerCase(),us=load('users',{});
    if(us[em])return msg('That email already has an account. Use Sign in.');
    const salt=Math.random().toString(36).slice(2);us[em]={name:f.name.trim(),salt,h:await hash(f.password,salt)};save('users',us);sset('session',em);done()}catch(x){msg('Something went wrong: '+x.message)}};
  $('#signin').onsubmit=async e=>{e.preventDefault();try{const f=Object.fromEntries(new FormData(e.target)),em=f.email.trim().toLowerCase(),u=load('users',{})[em];
    if(!u||u.h!==await hash(f.password,u.salt))return msg('Email or password is wrong.');sset('session',em);done()}catch(x){msg('Something went wrong: '+x.message)}}};
addEventListener('hashchange',render);render();
