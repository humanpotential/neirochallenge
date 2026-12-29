/* КАЛЕНДАРЬ ЖИЗНИ · РАБОТА КАЛЕНДАРЯ. Здесь ничего менять не нужно */
document.getElementById("life-calendar").innerHTML = `
<div id="lc" lang="ru"><div class="in">
<div id="lc-first" hidden><div id="lc-mosaic" aria-hidden="true"></div><h2 id="lc-h1" data-t="heroBig"></h2><div id="lc-low"><div id="lc-slot0"></div><h3 data-t="askDate"></h3><div id="lc-slot1"></div></div></div>
<div id="lc-dates"><div class="date">
<label>День<select id="lc-d"></select></label><label>Месяц<select id="lc-m"></select></label><label>Год<select id="lc-y"></select></label>
</div><p class="small" id="lc-bad" role="alert"></p></div>
<button id="lc-start" data-t="start" hidden></button>
<div class="cols" id="lc-main" hidden>
<section>
<div id="lc-top" role="status"><p id="lc-t1"></p><p id="lc-t2"></p><p id="lc-t3"></p></div>
<div id="lc-intro"><h2 class="big" data-t="goalsTitle"></h2><button id="lc-goals"></button></div>
<canvas id="lc-cv" role="img" aria-label="Календарь жизни по месяцам"></canvas>
<button id="lc-keep" class="link" data-t="next"></button>
<p class="small"><span data-t="legend"></span> <span id="lc-gl" data-t="goalsLegend"></span></p>
<button id="lc-gedit" class="link" data-t="goalsEdit"></button>
</section>
<section>
<dl id="lc-facts"></dl>
<details id="lc-set"><summary data-t="settings"></summary>
<div id="lc-slot2"></div>
<div class="block"><div class="row"><label for="lc-a"><i style="background:#fff"></i><span data-t="many"></span><b id="lc-ao"></b></label><input type="range" id="lc-a"></div>
<div class="row"><label for="lc-b"><i style="background:rgba(255,255,255,.68)"></i><span data-t="enough"></span><b id="lc-bo"></b></label><input type="range" id="lc-b"></div>
<div class="row"><label for="lc-c"><i style="background:rgba(255,255,255,.4)"></i><span data-t="less"></span><b id="lc-co"></b></label><input type="range" id="lc-c"></div>
<div class="row"><label><i style="background:rgba(255,255,255,.18)"></i><span data-t="care"></span><b id="lc-eo"></b></label></div></div>
<fieldset><legend>Календарь до возраста</legend><div class="pick" id="lc-lifes"></div></fieldset>
</details>
<details id="lc-install"><summary data-t="installTitle"></summary>
<div id="lc-steps"></div></details>
</section>
</div>
<div class="view" id="lc-edit" hidden>
<button class="link back" data-back></button>
<h2 class="big" data-t="goalsTitle"></h2><p class="small" data-t="goalsHint"></p>
<div id="lc-rows"></div>
<p class="err" id="lc-gerr" role="alert"></p>
<button id="lc-gsave" data-t="goalsSave"></button>
<button class="link" id="lc-gclear"></button>
</div>
<div id="lc-slide" hidden>
<button class="link back" data-back></button>
<h2 class="big" data-t="keep"></h2>
<div class="ph" id="lc-ph"><img id="lc-out" alt="Слайд для экрана телефона"><span id="lc-clock" aria-hidden="true"></span></div>
<button id="lc-save" data-t="save"></button>
<button id="lc-print" class="link" data-t="print"></button>
<p class="small" id="lc-msg" role="status"></p>
<div id="lc-slot3"></div>
<button id="lc-again"></button>
<a id="lc-logo" href="${(window.LIFE||{}).logoLink||"https://humanpotential.pro/"}" target="_blank" rel="noopener"><img src="${window.LIFE_BASE||""}logo.png" width="122" height="22" alt="Institute of Human Potential"></a>
</div>
<div id="lc-sheet" hidden>
<button class="link back" id="lc-sback"></button>
<h2 class="big" data-t="printTitle"></h2>
<button id="lc-zoom"><img id="lc-page" alt="Лист А4 с моими событиями"></button>
<p class="small" data-t="printZoom"></p>
<button id="lc-doprint" data-t="print"></button>
<button id="lc-dosave" class="link" data-t="printSave"></button>
<p class="small" id="lc-smsg" role="status"></p>
</div>
</div><div id="lc-bar" hidden><nav id="lc-tabs"></nav></div></div>
`;

(function(){
const T=window.LIFE||{}, $=i=>document.getElementById('lc-'+i), root=document.getElementById('lc'), KEY='life-calendar-challenge';
root.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]||'');
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const pl=(n,a,b,c)=>{const x=n%100,y=n%10;return x>10&&x<20?c:y===1?a:y>1&&y<5?b:c};
const yrs=n=>n+' '+pl(n,'год','года','лет'), mos=n=>n+' '+pl(n,'месяц','месяца','месяцев');
const ageText=l=>{const y=Math.floor(l/12),m=l%12;return y?yrs(y)+(m?' '+mos(m):''):mos(m)};
const Y=new Date().getFullYear(), days=(y,m)=>new Date(y,m,0).getDate();
let s={d:1,m:1,y:Y-40,bg:'dark',mine:false,tuned:false,goals:[null,null,null,null]};
try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const ruler=document.createElement('canvas').getContext('2d');
s.bg='dark';
let view='life',touched=false;
if(!Array.isArray(s.goals)||s.goals.length!==4)s.goals=[null,null,null,null];
const pickSel=()=>{if(!s.goals[s.sel]){const i=s.goals.findIndex(Boolean);s.sel=i<0?null:i}};pickSel();
const TH={dark:{bg:'#0a1233',ink:'#fff',soft:'#b9c4ea',lived:'#2b409f',a:'#ffffff',b:'rgba(255,255,255,.68)',c:'rgba(255,255,255,.4)',e:'rgba(255,255,255,.18)',g:T.colors||['#afad6e','#7f9fc9','#b08aa8','#7f9fa3']},
 white:{bg:'#fff',ink:'#0a1233',soft:'#53608f',lived:'#b4c1ff',a:'#0a1233',b:'rgba(10,18,51,.64)',c:'rgba(10,18,51,.38)',e:'rgba(10,18,51,.16)',g:T.colors||['#afad6e','#7f9fc9','#b08aa8','#7f9fa3']}};
TH.print={bg:'#fff',ink:'#0a1233',soft:'#53608f',lived:'#c5cff5',a:'#fff',b:'#eeeef3',c:'#dfe0e8',e:'#cdcfdb',line:'#9aa3c4',g:TH.white.g};
const opts=a=>a.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
$('m').innerHTML=opts(MON.map((t,i)=>[i+1,t]));
$('y').innerHTML=opts(Array.from({length:100},(_,i)=>[Y-i,Y-i]));
const radio=(n,l)=>l.map(([v,t])=>`<label><input type="radio" name="lc-${n}" id="lc-${n}-${v}" value="${v}"><span>${t}</span></label>`).join('');
$('lifes').innerHTML=radio('life',[70,80,90,100].map(v=>[v,v]));

/* сколько месяцев прожито и сколько дней прошло в текущем месяце жизни */
function calc(){
  const n=new Date(),y=n.getFullYear(),m=n.getMonth(),at=k=>new Date(y,m+k,Math.min(s.d,new Date(y,m+k+1,0).getDate()));
  const k=n<at(0)?-1:0,from=at(k),next=at(k+1);
  return {lived:(y-s.y)*12+m+1-s.m+k,next,len:Math.round((next-from)/864e5),gone:Math.floor((n-from)/864e5+.05)+1};
}
function fix(){
  const age=Math.floor(calc().lived/12);
  s.life=Math.max(s.want||T.lifeUntil||90,age>=90?100:age>=80?90:age>=70?80:70);
  const ev=n=>Math.ceil(n/2)*2;
  if(!s.tuned||!s.c){s.tuned=false;s.a=Math.max(T.manyUntil||60,age+5);s.b=Math.max(T.enoughUntil||70,s.a+4);s.c=Math.max(T.lessUntil||80,s.b+4)}
  s.c=Math.min(ev(s.c),s.life-2);s.b=Math.min(ev(s.b),s.c-2);s.a=Math.min(ev(s.a),s.b-2);
}
const fontsReady=()=>document.fonts?Promise.all([500,800].map(k=>document.fonts.load(k+' 40px Manrope','лет 45'))).catch(()=>{}):Promise.resolve();
const lifeMonth=q=>(q.y-s.y)*12+q.m-s.m-(q.d<Math.min(s.d,days(q.y,q.m))?1:0);
const font=(k,z)=>`${k===401?400:k} ${z}px Manrope,Arial,sans-serif`;
/* место даты на календаре: номер клетки и доля внутри неё */
const place=q=>{const i=lifeMonth(q),m0=s.m-1+i,y=s.y+Math.floor(m0/12),m=(m0%12+12)%12+1,a={y,m,d:Math.min(s.d,days(y,m))},m1=m%12+1,y1=m===12?y+1:y,b={y:y1,m:m1,d:Math.min(s.d,days(y1,m1))};return i+(utc(q)-utc(a))/(utc(b)-utc(a))};
let every=false; /* true — рисуем все события сразу */
const chosen=()=>[0,1,2,3].filter(k=>s.goals[k]&&(every||s.sel===k)&&utc(s.goals[k])>utc(today()));
function grid(x,t,gx,gy,gw,gh,lab){
  const rows=s.life/2,mid=gw*.03,cw=(gw-mid)/24,rh=gh/rows,w=cw*.78,h=rh*.72,p0=place(today());
  const px=i=>gx+i%24*cw+(i%24>11?mid:0),py=i=>gy+Math.floor(i/24)*rh;
  for(let i=0;i<s.life*12;i++){
    const X=px(i),Z=py(i),yr=i/12;
    x.fillStyle=i+1<=p0?t.lived:yr<s.a?t.a:yr<s.b?t.b:yr<s.c?t.c:t.e;x.fillRect(X,Z,w,h);
    if(i<p0&&i+1>p0){x.fillStyle=t.lived;x.fillRect(X,Z,w*(p0-i),h)}
    if(t.line){x.strokeStyle=t.line;x.lineWidth=Math.max(1,cw*.03);x.strokeRect(X,Z,w,h)}
  }
  /* полоса от сегодня до события; самое близкое рисуется сверху */
  chosen().sort((a,b)=>utc(s.goals[b])-utc(s.goals[a])).forEach(k=>{
    const p1=Math.max(place(s.goals[k]),p0+.25),ex=cw*.07,ez=rh*.09;x.fillStyle=t.g[k];
    for(let i=Math.floor(p0);i<Math.min(p1,s.life*12);i++){
      const a=Math.max(p0-i,0),b=Math.min(p1-i,1),W=w+ex*2;x.fillRect(px(i)-ex+W*a,py(i)-ez,W*(b-a),h+ez*2);
    }
  });
  x.textBaseline='middle';x.textAlign='right';x.fillStyle=t.soft;x.font=font(500,lab);
  for(let q=0;q<s.life;q+=10)x.fillText(q,gx-lab*.7,gy+q/2*rh+h/2);
}
function screenGrid(){
  const c=$('cv'),W=880,L=62,rh=28,H=s.life/2*rh+10;c.width=W;c.height=H;
  const x=c.getContext('2d');grid(x,TH.dark,L,6,W-L-4,H-10,26);
}
function put(x,text,k,size,X,Y,max){ /* строка, которая сама уменьшается */
  x.font=font(k,size);const w=x.measureText(text).width;
  if(w>max){size=Math.max(size*.62,size*max/w*.98);x.font=font(k,size);if(x.measureText(text).width>max){while(text&&x.measureText(text+'…').width>max)text=text.slice(0,-1);text=text.trim()+'…'}}
  x.textBaseline='alphabetic';x.textAlign='left';x.fillText(text,X,Y);
}
const when=q=>`${q.d} ${MON[q.m-1]} ${q.y}`;
function wallpaper(c,W,H){
  const x=c.getContext('2d'),t=TH[s.bg];c.width=W;c.height=H;x.fillStyle=t.bg;x.fillRect(0,0,W,H);
  const all=has(),gw=Math.min(W*.8,H*.42),gx=(W-gw)/2+W*.02,u=gw/.8,gy=H*(all?.275:.325),gh=H*(all?.345:.535);
  every=true;grid(x,t,gx,gy,gw,gh,u*.026);every=false;
  if(all){
    const N=same([0,1,2,3].filter(k=>s.goals[k]).map(nm),800,u*.064,gw-u*.09,u*.04);let y=gy+gh+u*.1;
    s.goals.forEach((q,k)=>{if(!q)return;const z=u*.056;x.fillStyle=t.g[k];x.fillRect(gx,y-z*.82,z,z);
      x.fillStyle=t.ink;put(x,nm(k),800,N,gx+z*1.6,y,gw-z*1.6);x.fillStyle=t.soft;put(x,when(q),401,u*.036,gx+z*1.6,y+u*.05,gw);y+=u*.158});
  }
}
/* лист А4 для печати: слева вся жизнь, справа месяцы до каждого события */
const MS=['янв','фев','мар','апр','май','июн','июл','авг','сен','окт','ноя','дек'];
function sheet(c){
  const W=3508,H=2480,M=150,x=c.getContext('2d'),t=TH.print,n=today();c.width=W;c.height=H;x.fillStyle='#fff';x.fillRect(0,0,W,H);
  x.fillStyle=t.ink;put(x,T.allTitle,800,130,M,M+100,1200);
  every=true;grid(x,t,M+70,M+220,1130,H-M*2-330,32);every=false;
  x.fillStyle=t.soft;put(x,T.printLegend,401,32,M+70,H-M+10,1250);
  const L=1560,R=W-M,ks=[0,1,2,3].filter(k=>s.goals[k]&&utc(s.goals[k])>=utc(n)),top=M+10,bot=H-M-90,bh=(bot-top)/Math.max(1,ks.length);
  const N=ks.length?same(ks.map(nm),800,84,R-L-100,52):84;
  ks.forEach((k,j)=>{
    const q=s.goals[k],y=top+j*bh,yrsN=q.y-n.y+1,gy=y+215,room=bh-215-60,rh=Math.min(84,room/yrsN),lw=120,cw=(R-L-lw)/12;
    x.fillStyle=t.g[k];x.fillRect(L,y+12,66,66);x.fillStyle=t.ink;put(x,nm(k),800,N,L+100,y+78,R-L-100);
    x.fillStyle=t.soft;put(x,when(q),401,40,L+100,y+138,900);
    for(let a=0;a<yrsN;a++){
      if(rh>34||a%5===0){x.fillStyle=t.soft;put(x,String(n.y+a),500,Math.min(36,Math.max(26,rh*.6)),L,gy+a*rh+rh*.62,lw)}
      for(let m=1;m<=12;m++){
        const v=(n.y+a)*12+m;if(v<n.y*12+n.m||v>q.y*12+q.m)continue;
        const X=L+lw+(m-1)*cw,Z=gy+a*rh,w=cw*.92,h=rh*.84,last=v===q.y*12+q.m;
        x.fillStyle=t.g[k];if(last)x.fillRect(X,Z,w,h);else{x.globalAlpha=.2;x.fillRect(X,Z,w,h);x.globalAlpha=1}
        x.strokeStyle=t.g[k];x.lineWidth=4;x.strokeRect(X,Z,w,h);
        if(rh>44){x.fillStyle=t.ink;x.font=font(last?800:500,Math.min(34,rh*.44));x.textAlign='center';x.textBaseline='middle';x.fillText(MS[m-1],X+w/2,Z+h/2+2)}
      }
    }
  });
  x.fillStyle=t.ink;put(x,T.printHint,401,40,L,H-M+10,R-L);
}
function pdf(c){ /* одна страница А4 */
  const j=atob(c.toDataURL('image/jpeg',.93).split(',')[1]),body='q 841.89 0 0 595.28 0 0 cm /I Do Q',o=[
  '<</Type/Catalog/Pages 2 0 R>>','<</Type/Pages/Kids[3 0 R]/Count 1>>',
  '<</Type/Page/Parent 2 0 R/MediaBox[0 0 841.89 595.28]/Resources<</XObject<</I 4 0 R>>>>/Contents 5 0 R>>',
  `<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n${j}\nendstream`,
  `<</Length ${body.length}>>stream\n${body}\nendstream`];
  let d='%PDF-1.4\n';const at=o.map((v,i)=>{const p=d.length;d+=`${i+1} 0 obj\n${v}\nendobj\n`;return p}),z=d.length;
  d+=`xref\n0 6\n0000000000 65535 f \n${at.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')}trailer<</Size 6/Root 1 0 R>>\nstartxref\n${z}\n%%EOF`;
  return new Blob([Uint8Array.from(d,v=>v.charCodeAt(0))],{type:'application/pdf'});
}
/* ===== заставка: жизнь по порядку, от нуля ===== */
let dots=[];
function mosaic(){
  const box=$('mosaic'),n=T.lifeUntil||90,pics=(window.LIFE_PHOTOS||[]).filter(v=>v[0]<n).sort((a,b)=>a[0]-b[0]),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  box.innerHTML=Array.from({length:n},(_,y)=>`<div class="dot"><i>${y}</i></div>`).join('');
  dots=[...box.children];
  dots.forEach(e=>{const d=.4+Math.random()*.35,c=e.firstChild.style;c.animationDuration=d+'s';c.animationDelay=-Math.random()*d+'s'});
  /* фото занимает четыре кружка, как на макете */
  const spot=y=>Math.min(Math.floor(y/10),n/10-2)*10+Math.min(y%10,8);
  const show=pics.map(([y,src])=>{const m=new Image(),k=spot(y);m.alt='';m.src=src;dots[k].append(m);return{m,k,all:[k,k+1,k+10,k+11]}});
  const open=v=>{dots[v.k].classList.add('big');v.all.forEach(k=>dots[k].classList.add('under'))};
  const paint=live=>{
    dots.forEach(e=>e.classList.remove('big','under'));show.forEach(v=>v.m.style.visibility='');
    live.forEach(v=>{show.forEach(o=>{if(o!==v&&o.k===v.k)o.m.style.visibility='hidden'});open(v)});
    /* пять случайных кружков вспыхивают оранжевым */
    dots.forEach(e=>e.classList.remove('hot'));
    const free=dots.filter(e=>!e.classList.contains('under')&&!e.classList.contains('old'));
    for(let i=0;i<5&&free.length;i++)free.splice(Math.random()*free.length|0,1)[0].classList.add('hot');
  };
  let i=0;
  const step=()=>{
    if($('first').hidden)return;
    const c=show.length;paint(c?[0,1,2].map(d=>i-d).filter(v=>v>=0||i>=c).map(v=>show[(v%c+c)%c]):[]);i++;
  };
  /* в телефоне включено «Уменьшение движения»: фото сменяются плавно и медленнее */
  setTimeout(step,150);setInterval(step,calm?1800:520);
}
const lifeDots=()=>{if(!s.mine&&touched){const y=Math.floor(calc().lived/12);dots.forEach((e,k)=>e.classList.toggle('old',k<y))}};
let started=false;
/* ширина списка по тексту, чтобы стрелка стояла рядом с датой */
function snug(){root.querySelectorAll('select').forEach(e=>{const c=getComputedStyle(e);if(!e.selectedOptions[0])return;ruler.font=`${c.fontWeight} ${c.fontSize} Manrope,Arial,sans-serif`;e.style.width=Math.ceil(ruler.measureText(e.selectedOptions[0].textContent).width)+(e.closest('#lc-low')?24:20)+'px'})}
root.addEventListener('change',()=>snug());
function render(){
  s.d=Math.min(s.d,days(s.y,s.m));
  $('d').innerHTML=opts(Array.from({length:days(s.y,s.m)},(_,i)=>[i+1,i+1]));
  for(const k of['d','m','y'])$(k).value=s[k];
  const r=calc(),{lived}=r,bad=lived<0;
  $('bad').textContent=bad?T.wrongDate:'';
  $(s.mine?'slot2':'slot1').append($('dates'));snug();
  root.classList.toggle('hello',!s.mine);document.body.style.background='#0a1233';if(!s.mine){$('slot0').append($('start'));if(!started){started=true;mosaic()}}
  $('first').hidden=s.mine;$('start').hidden=s.mine;$('main').hidden=!s.mine||view!=='life';
  if(!s.mine||bad)return;
  fix();
  [['a',20,6],['b',22,4],['c',24,2]].forEach(([k,lo,hi])=>{const e=$(k);e.step=2;e.min=lo;e.max=s.life-hi;e.value=s[k];$(k+'o').textContent='до '+s[k]});
  $('eo').textContent='до '+s.life;
  $('life-'+s.life).checked=true;
  const F=[['Прожито',`${mos(lived)} из ${s.life*12}`]];
  if(s.a*12>lived)F.push([T.factForce,mos(s.a*12-lived)]);
  if(s.c*12>lived)F.push([T.factYears,yrs(Math.floor((s.c*12-lived)/12))]);
  list($('facts'),F);
  try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}
  screenGrid();views();
}
for(const k of['d','m','y'])$(k).addEventListener('change',e=>{s[k]=+e.target.value;touched=true;render();lifeDots()});
let asked=false;
$('start').addEventListener('click',()=>{if(calc().lived<0)return render();
  /* дату ещё не трогали: один раз напоминаем */
  if(!touched&&!asked){asked=true;$('bad').textContent=T.needDate;$('y').focus();return}
  s.mine=true;render();scrollTo(0,0)});
for(const k of['a','b','c'])$(k).addEventListener('input',e=>{
  s.tuned=true;s[k]=+e.target.value;
  if(k==='a')s.b=Math.max(s.b,s.a+2);
  if(k!=='c')s.c=Math.max(s.c,s.b+2);
  if(k==='c')s.b=Math.min(s.b,s.c-2);
  if(k!=='a')s.a=Math.min(s.a,s.b-2);
  render()});
root.querySelectorAll('[name=lc-life]').forEach(r=>r.addEventListener('change',()=>{s.want=+r.value;render()}));

const dl=window.claude?.use?window.claude.use('downloads').catch(()=>null):null;
const small=()=>matchMedia('(pointer:coarse)').matches&&Math.min(screen.width,screen.height)<600;
/* iPhone и iPad: меню «Поделиться», остальные: файл сразу скачивается */
const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
async function give(blob,name,ok,fail,box='msg'){
  try{
    if(dl){const d=await dl;if(!d)throw 0;await d.save({filename:name,data:blob})}
    else{
      const f=new File([blob],name,{type:blob.type});
      if(apple&&navigator.canShare&&navigator.canShare({files:[f]}))await navigator.share({files:[f]});
      else{const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=name;l.click()}
    }
    $(box).textContent=ok;
  }catch(e){$(box).textContent=e&&e.name==='AbortError'?'':fail}
}
/* слайд под размер экрана: готовится сразу, как только его открыли */
let ready=null;
function slide(){
  const q=devicePixelRatio||1,A=Math.min(screen.width,screen.height)*q,B=Math.max(screen.width,screen.height)*q,c=document.createElement('canvas');
  wallpaper(c,small()?Math.round(A):1290,small()?Math.round(B):2796);
  const url=c.toDataURL('image/png');ready=new Blob([Uint8Array.from(atob(url.split(',')[1]),z=>z.charCodeAt(0))],{type:'image/png'});
  const n=new Date();$('clock').textContent=n.getHours()+':'+String(n.getMinutes()).padStart(2,'0');$('ph').className='ph '+s.bg;
  $('out').src=url;$('msg').textContent='';$('print').hidden=!has();sure=false;$('again').textContent=T.again;
}
$('keep').addEventListener('click',()=>{ /* следующее событие, после последнего — финальный экран */
  const k=[0,1,2,3].find(k=>k>s.sel&&s.goals[k]);if(k===undefined)return go('slide');
  s.sel=k;keep();screenGrid();views();scrollTo(0,0)});
$('again').addEventListener('click',()=>{ /* первое нажатие переспрашивает, второе стирает события; дата рождения остаётся */
  if(!sure){sure=true;$('again').textContent=T.goalsSure;return}
  s.goals=[null,null,null,null];s.sel=null;keep();screenGrid();go('edit');
});
$('save').addEventListener('click',()=>give(ready,'moi-sobytiya.png',T.saved,T.saveByHand));
/* лист для печати: сначала показываем его целиком, под ним «Распечатать» и «Сохранить файл» */
let file=null,paper=null;
function page(){
  const c=document.createElement('canvas');sheet(c);file=pdf(c);
  const url=c.toDataURL('image/jpeg',.93);$('page').src=url;$('zoom').classList.remove('on');$('smsg').textContent=apple&&!dl?T.printApple:'';
  unpage();paper=new Image();paper.id='life-paper';paper.alt='';paper.src=url;document.body.append(paper);document.body.classList.add('life-print');
}
function unpage(){if(paper)paper.remove();paper=null;document.body.classList.remove('life-print')}
$('print').addEventListener('click',()=>go('sheet'));
$('zoom').addEventListener('click',()=>{const z=$('zoom');z.classList.toggle('on');z.scrollLeft=0});
$('doprint').addEventListener('click',()=>{$('smsg').textContent=T.printed;try{window.print()}catch(e){}});
$('dosave').addEventListener('click',()=>give(file,'moi-sobytiya-A4.pdf',T.printSaved,T.printFail,'smsg'));

/* ===== три важные даты ===== */
const GC=TH.dark.g,has=()=>s.goals.some(Boolean),keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}};
const utc=q=>Date.UTC(q.y,q.m-1,q.d)/864e5,today=()=>{const n=new Date();return{y:n.getFullYear(),m:n.getMonth()+1,d:n.getDate()}};
const dys=n=>n+' '+pl(n,'день','дня','дней'),nm=k=>s.goals[k].name||T.one+' '+(k+1);
const months=(a,b)=>(b.y-a.y)*12+b.m-a.m-(b.d<Math.min(a.d,days(b.y,b.m))?1:0);
function gap(a,b){ /* годы, месяцы и дни между датами */
  const n=months(a,b),i=a.m-1+n,y=a.y+Math.floor(i/12),m=i%12+1,rest=utc(b)-utc({y,m,d:Math.min(a.d,days(y,m))});
  return [n>=12?yrs(Math.floor(n/12)):'',n%12?mos(n%12):'',rest?dys(rest):''].filter(Boolean).join(' ');
}
/* цифры и слова разного размера */
const rich=(el,s)=>{el.replaceChildren(...s.split(/(\d+)/).filter(Boolean).map(v=>Object.assign(document.createElement(/\d/.test(v)?'b':'span'),{textContent:v})))};
const list=(el,F)=>{el.innerHTML=F.map(()=>'<div><dt></dt><dd></dd></div>').join('');F.forEach((f,i)=>{el.children[i].children[0].textContent=f[0];const v=el.children[i].children[1],u=document.createElement('span');rich(v,f[1]);const n=v.querySelector('b');while(n&&n.nextSibling)u.append(n.nextSibling);v.append(u)})};
function views(){
  const on=s.mine;
  $('main').hidden=!on||view!=='life';$('edit').hidden=view!=='edit';
  /* установка на телефон: на первом экране и на последнем */
  if(view==='slide')$('slot3').append($('install'));else $('set').after($('install'));
  pickSel();const q=s.goals[s.sel];$('goals').textContent=T.goalsAdd;$('intro').hidden=has();$('keep').hidden=$('gedit').hidden=$('gl').hidden=$('top').hidden=!q;$('slide').hidden=!on||view!=='slide';$('sheet').hidden=!on||view!=='sheet';
  const tabs=on&&has()&&view==='life';$('bar').hidden=!tabs;root.classList.toggle('tabs',tabs);
  $('tabs').innerHTML=[0,1,2,3].map(k=>`<button style="--g:${GC[k]}" aria-current="${s.sel===k}"><span></span></button>`).join('');
  [...$('tabs').children].forEach((b,k)=>{b.firstChild.textContent=s.goals[k]?nm(k):'+ Добавить';b.onclick=()=>{if(!s.goals[k])return go('edit');s.sel=k;keep();screenGrid();views();$('tabs').children[k].focus({preventScroll:true})}});
  if(q){
    const left=utc(q)-utc(today()),big=left>0?gap(today(),q):left?T.goalPast:T.goalToday;
    $('t1').textContent=nm(s.sel);rich($('t2'),left>0?`${T.left} ${big}`:big);$('t2').style.color=GC[s.sel];
    $('t3').textContent=left<0?T.goalPastHint:`${q.d} ${MON[q.m-1]} ${q.y}`;
    fit();
  }
}
/* один размер букв на всех экранах событий: берём такой, чтобы поместилось самое длинное */
function same(texts,k,size,max,min){ruler.font=font(k,size);const w=Math.max(...texts.map(v=>ruler.measureText(v).width));return Math.max(min,Math.floor(Math.min(size,size*max/w*.98)))}
function fit(){
  const w=$('top').clientWidth,g=[0,1,2,3].filter(k=>s.goals[k]);if(!w||!g.length)return;
  $('t1').style.fontSize=same(g.map(nm),800,40,w+10,29)+'px';
}
addEventListener('resize',()=>fit());
/* экран, где пишем цели и даты */
function editor(){
  const Y0=new Date().getFullYear(),e0=t=>`<option value="">${t}</option>`;
  $('rows').innerHTML=[0,1,2,3].map(k=>`<div class="g" style="--g:${GC[k]}"><div class="top"><b>${T.one} ${k+1}</b><button type="button" id="lc-x${k}"></button></div>
<input type="text" id="lc-n${k}" maxlength="60" autocomplete="off" aria-label="${T.one} ${k+1}">
<p class="when">${T.goalWhen}</p><div class="date"><select id="lc-gd${k}" aria-label="День" required>${e0('День')}${opts(Array.from({length:31},(_,i)=>[i+1,i+1]))}</select><select id="lc-gm${k}" aria-label="Месяц" required>${e0('Месяц')}${opts(MON.map((t,i)=>[i+1,t]))}</select><select id="lc-gy${k}" aria-label="Год" required>${e0('Год')}${opts(Array.from({length:61},(_,i)=>[Y0+i,Y0+i]))}</select></div></div>`).join('');
  [0,1,2,3].forEach(k=>{
    const q=s.goals[k];$('n'+k).placeholder=T.goalPlaceholder;$('x'+k).textContent=T.goalClear;$('x'+k).setAttribute('aria-label',`${T.goalClear}: ${T.one} ${k+1}`);
    if(q){$('n'+k).value=q.name;$('gd'+k).value=q.d;$('gm'+k).value=q.m;if(q.y<Y0)$('gy'+k).add(new Option(q.y,q.y),1);$('gy'+k).value=q.y}
    $('x'+k).onclick=()=>{for(const i of['n','gd','gm','gy'])$(i+k).value='';snug();$('n'+k).focus()};
  });
  snug();$('gerr').textContent='';$('gclear').textContent=T.goalsClearAll;$('gclear').hidden=!has();sure=false;
}
let sure=false;
$('rows').addEventListener('input',()=>{$('gerr').textContent=''});
$('gclear').addEventListener('click',()=>{
  if(!sure){sure=true;$('gclear').textContent=T.goalsSure;return}
  s.goals=[null,null,null,null];s.sel=null;keep();editor();screenGrid();
});
$('gsave').addEventListener('click',()=>{
  const out=[];
  for(let k=0;k<3;k++){
    const name=$('n'+k).value.trim(),d=+$('gd'+k).value,m=+$('gm'+k).value,y=+$('gy'+k).value;
    if(!name&&!d&&!m&&!y){out.push(null);continue}
    const old=s.goals[k],same=old&&old.d===d&&old.m===m&&old.y===y;let err='';
    if(!d||!m||!y)err=`${T.one} ${k+1}: поставь день, месяц и год.`;
    else if(d>days(y,m))err=`${T.one} ${k+1}: в этом месяце нет ${d}-го числа.`;
    else if(!same&&utc({y,m,d})<=utc(today()))err=`${T.one} ${k+1}: эта дата уже прошла. Поставь дату впереди.`;
    if(err){$('gerr').textContent=err;return}
    out.push({name,d,m,y,from:same?old.from:today()});
  }
  s.goals=out;pickSel();keep();screenGrid();go('life');
});
function go(v,back){
  if(v==='sheet'&&!has())v='life';
  view=v;if(!back)try{history.pushState({lc:v},'')}catch(e){}
  if(v==='edit')editor();if(v==='slide')slide();if(v==='sheet')page();else unpage();views();scrollTo(0,0);
}
addEventListener('popstate',e=>{if(s.mine)go(e.state&&['edit','slide','sheet'].includes(e.state.lc)?e.state.lc:'life',true)});
$('goals').addEventListener('click',()=>go('edit'));$('gedit').addEventListener('click',()=>go('edit'));
$('sback').textContent='← '+T.back;$('sback').addEventListener('click',()=>go('slide'));
root.querySelectorAll('[data-back]').forEach(b=>{b.textContent='← '+T.back;b.addEventListener('click',()=>go('life'))});

/* иконка и запуск без строки браузера */
function iconUrl(z){
  const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=z;
  x.fillStyle='#0a1233';x.fillRect(0,0,z,z);
  for(let i=0;i<20;i++){x.fillStyle=i<9?'#3f59c9':i<12?'#afad6e':'#fff';x.fillRect(z*(.19+i%4*.162),z*(.18+Math.floor(i/4)*.133),z*.134,z*.105)}
  return c.toDataURL('image/png');
}
try{
  const H=document.head,put=(tag,sel,o)=>{H.querySelectorAll(sel).forEach(e=>e.remove());H.append(Object.assign(document.createElement(tag),o))};
  const ic=T.icon||iconUrl(180),big=T.icon||iconUrl(512);
  put('link','link[rel^="apple-touch-icon"]',{rel:'apple-touch-icon',href:ic});
  put('meta','meta[name="apple-mobile-web-app-title"]',{name:'apple-mobile-web-app-title',content:T.iconName||'Календарь жизни'});
  put('meta','meta[name="apple-mobile-web-app-capable"]',{name:'apple-mobile-web-app-capable',content:'yes'});
  put('meta','meta[name="theme-color"]',{name:'theme-color',content:'#0a1233'});
  if(location.protocol==='https:'&&!window.claude){
    const u=location.origin+location.pathname;
    put('link','link[rel="manifest"]',{rel:'manifest',href:'data:application/manifest+json,'+encodeURIComponent(JSON.stringify({name:T.iconName,short_name:T.iconName,id:u,start_url:u,scope:u,display:'standalone',background_color:'#0a1233',theme_color:'#0a1233',icons:[{src:big,sizes:'512x512',type:'image/png'}]}))});
  }
  
}catch(e){}
/* шаги установки: на телефоне показываем только его шаги, на компьютере оба списка */
{const ic={share:'<svg viewBox="0 0 20 20" aria-label="Поделиться"><path d="M10 12.500V2M6.500 5L10 1.500 13.500 5M6.500 8H4v10h12V8h-2.500"/></svg>',dots:'<svg viewBox="0 0 20 20" aria-label="три точки"><path d="M4 10h.01M10 10h.01M16 10h.01" stroke-width="3"/></svg>',more:'<svg viewBox="0 0 20 20" aria-label="три точки"><path d="M10 4v.01M10 10v.01M10 16v.01" stroke-width="3"/></svg>'};
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua),and=/Android/.test(ua),li=a=>[].concat(a||[]).map(t=>`<li><span>${t.replace(/\{(\w+)\}/g,(m,k)=>ic[k]||m)}</span></li>`).join('');
$('steps').innerHTML=(and?'':`<h3>iPhone</h3><ol>${li(T.installIphone)}</ol>`)+(ios?'':`<h3>Android</h3><ol>${li(T.installAndroid)}</ol>`)}
$('install').hidden=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true;

/* обновление: при каждом открытии и когда наступает новый день */
let day=new Date().toDateString();
const fresh=()=>{const d=new Date().toDateString();if(d!==day){day=d;render()}};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)fresh()});
setInterval(fresh,60000);
render();
fontsReady().then(()=>{render();snug()});
})();
