import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { results, contact } from '../data/site';

gsap.registerPlugin(ScrollTrigger,SplitText);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const FAC=results.map(r=>[r.name,r.accepted]);

/* ---------- 165 qeliza që udhëtojnë nëpër faqe ---------- */
const N=165,cv=$('#c'),g=cv.getContext('2d'),st={intro:calm?1:0,p1:0,p2:0,x1:0,x2:0};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const fac=[],first=[];FAC.forEach((f,k)=>{first.push(fac.length);for(let i=0;i<f[1];i++)fac.push(k)});
const delay=fac.map(()=>rnd()),far=fac.map(()=>[rnd()*2-1,rnd()*2-1]);
const ball=(i,n,R)=>{const y=1-2*(i+.5)/n,a=i*2.39996,q=Math.sqrt(1-y*y),r=R*Math.cbrt((i%5+2)/6);return[Math.cos(a)*q*r,y*r,Math.sin(a)*q*r]};
const tilt=[[.35,0],[1.15,.6],[-1.05,.5]];
const ring=(o,a)=>{const[x,z]=tilt[o],X=Math.cos(a),Z=Math.sin(a),y=Z*Math.sin(x);return[X*Math.cos(z)-y*Math.sin(z),X*Math.sin(z)+y*Math.cos(z),Z*Math.cos(x)]};
const hex=[];for(let i=0;i<12;i++){const a=(i%6)*Math.PI/3+.3,R=i<6?.5:.93;hex.push([Math.cos(a)*R,Math.sin(a)*R,0])}
const heart=(()=>{const inside=(x,y)=>{const a=x*1.18,b=-y*1.18+.12;return(a*a+b*b-1)**3-a*a*b*b*b<0},out=[];
  while(out.length<N){let best,bd=-1;for(let k=0;k<40;k++){const x=rnd()*2.2-1.1,y=rnd()*2.3-1.15;if(!inside(x*1.06,y*1.06))continue;let d=9;for(const p of out)d=Math.min(d,(p[0]-x)**2+(p[1]-y)**2);if(d>bd){bd=d;best=[x,y]}}if(best)out.push([best[0],best[1],(rnd()-.5)*.35])}return out})();
const SHAPE=[
 (i,t)=>{if(i<45)return[...ball(i,45,.3),.088];const j=i-45,o=j%3,k=j/3|0;return[...ring(o,k/40*6.2832+t*(.35+o*.08)),k%10?.017:.072]},
 i=>{const c=i<102,j=i-102,a=c?i/17|0:6+j%6,b=c?i%17:j/6|0,p=ball(b,c?17:11,c?.16:.1),h=hex[a],e=1+st.p1*.35;return[h[0]*e+p[0]*(1+st.p1),h[1]*e+p[1]*(1+st.p1),h[2]+p[2]*(1+st.p1),c?.075:.055]},
 (i,t)=>{const e=1+st.p2*.55;if(i<110){const s=i%2,k=(i/2|0)/54,a=k*9.4+s*Math.PI+t*.5+st.p2*3;return[Math.cos(a)*.42*e,(k-.5)*2.05,Math.sin(a)*.42*e,.062]}const j=i-110,r=j/5|0,m=(j%5-2)/2*.29*e,k=(r+.5)/11,a=k*9.4+t*.5+st.p2*3;return[Math.cos(a)*m,(k-.5)*2.05,Math.sin(a)*m,.036]},
 (i,t)=>{const p=heart[i],e=t*1.15%1,b=calm?1:1+.075*Math.exp(-((e-.12)**2)/.004)+.045*Math.exp(-((e-.36)**2)/.005);return[p[0]*b,p[1]*b,p[2],.078*b]}
];
function glass(lo,mid,hi,soft){const n=soft?420:176,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),R=n/2-2,o=n/2;
  const rad=(x,y,r0,r1,st)=>{const G=q.createRadialGradient(x,y,r0,x,y,r1);st.forEach(([a,b])=>G.addColorStop(a,b));return G},disc=(f,r=R)=>{q.fillStyle=f;q.beginPath();q.arc(o,o,r,0,6.2832);q.fill()};
  disc(rad(o*.8,o*.72,0,R*1.28,[[0,hi],[.42,mid],[1,lo]]));
  disc(rad(o,o,R*.62,R,[[0,'#ffffff00'],[.8,hi+'55'],[.95,hi+'e0'],[1,'#ffffff']]));
  q.fillStyle=rad(o*1.05,o*1.02,0,R*.46,[[0,lo],[.55,lo+'d0'],[1,lo+'00']]);q.beginPath();q.arc(o*1.08,o*1.08,R*.46,0,6.2832);q.fill();
  q.fillStyle=rad(o*1.38,o*1.46,0,R*.5,[[0,'#ffd9fa99'],[1,'#ffd9fa00']]);q.beginPath();q.arc(o,o,R*.97,0,6.2832);q.fill();
  q.save();q.translate(o*.62,o*.55);q.rotate(-.7);q.scale(1,.55);q.fillStyle=rad(0,0,0,R*.36,[[0,'#fff'],[.45,'#ffffffd0'],[1,'#ffffff00']]);q.beginPath();q.arc(0,0,R*.36,0,6.2832);q.fill();q.restore();return c}
const SPR=[glass('#4c32a0','#7d5fd0','#c9b8fa'),glass('#1a5aa8','#3e92d1','#b3e2ff'),glass('#9a3f98','#d983cf','#ffd6f5'),glass('#127a90','#3fbccf','#c6fbff'),glass('#d58206','#ffc93c','#fff1b8')];
/* çdo formë ka vendin e vet në faqe; pozicionet ruhen dhe rifreskohen vetëm kur ndryshon faqja */
const slots=$$('[data-shape]').sort((a,b)=>a.dataset.shape-b.dataset.shape),units=$$('.unit');
let W,H,D,cols,A=[],U=[],stop=[],Y=0,cur=0;
function measure(){W=innerWidth;H=cv.clientHeight;const d=Math.min(devicePixelRatio||1,2);if(cv.width!==Math.round(W*d)||cv.height!==Math.round(H*d)){D=d;cv.width=Math.round(W*d);cv.height=Math.round(H*d)}
  cols=W<900?17:34;const y=scrollY;
  A=slots.map((e,k)=>{const r=e.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top+y+r.height/2,S:Math.min(r.width*.46,r.height*(k==0?.47:.43))}});
  U=units.map(e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top+y,c:r.width/cols}});
  stop=[...A.map(a=>a.y),U[0].y+Math.min(H*.12,140)];stop[0]=Math.min(stop[0],innerHeight*.5)}
const target=()=>{const f=scrollY+innerHeight*.5;let k=0;while(k<3&&f>stop[k+1])k++;const u=(f-stop[k])/(stop[k+1]-stop[k]);return k+Math.max(0,Math.min(1,(u-.2)/.52))};
const ss=x=>x<=0?0:x>=1?1:x*x*x*(x*(x*6-15)+10),m={x:-999,y:-999,tx:-999,ty:-999,rx:0,ry:0};
addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){m.tx=e.clientX;m.ty=e.clientY}});
function proj(k,p,t){const a=A[k],ay=(k==1?Math.sin(t*.5)*.75:k==3?Math.sin(t*.6)*.22:t*.12*(k==0))+m.rx*.35,ax=(k==1?.35:0)+m.ry*.2,z0=k==2?.32:0,[x,y,z]=p;
  const X=x*Math.cos(ay)+z*Math.sin(ay),Q=-x*Math.sin(ay)+z*Math.cos(ay),V=y*Math.cos(ax)-Q*Math.sin(ax),Z=y*Math.sin(ax)+Q*Math.cos(ax),f=3.4/(3.4-Z);
  return[a.x+(k==1?st.x1:k==2?st.x2:0)+(X*Math.cos(z0)-V*Math.sin(z0))*a.S*f,a.y-Y+(X*Math.sin(z0)+V*Math.cos(z0))*a.S*f,Z,f]}
function at(k,i,t){if(k>=4){const u=U[fac[i]],n=i-first[fac[i]];return[u.x+(n%cols+.5)*u.c,u.y-Y+((n/cols|0)+.5)*u.c,0,u.c*.45]}
  const p=SHAPE[k](i,t),q=proj(k,p,t);return[q[0],q[1],q[2],p[3]*A[k].S*q[3]]}
function line(k,pts,t,al,w,close){g.globalAlpha=al;g.lineWidth=w;g.beginPath();pts.forEach((p,i)=>{const q=proj(k,p,t);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});if(close)g.closePath();g.stroke();g.globalAlpha=1}
const items=fac.map((f,i)=>({i,x:0,y:0,z:0,r:0}));
function draw(t){
  Y=scrollY;const to=target();cur+=(to-cur)*(calm?1:.12);if(Math.abs(to-cur)<.0005)cur=to;
  g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
  if(cur>=4&&(U[0].y-Y>H||U[4].y+99<Y))return;
  m.x+=(m.tx-m.x)*.14;m.y+=(m.ty-m.y)*.14;if(m.tx>0){m.rx+=((m.tx/W-.5)*2-m.rx)*.05;m.ry+=((m.ty/H-.5)*2-m.ry)*.05}
  const s=cur,k=Math.min(3,s|0),f=s-k,S=A[k].S,vis=j=>Math.max(0,1-Math.abs(s-j)*5)*(j?1:ss(st.intro*2-1));g.lineCap=g.lineJoin='round';g.strokeStyle='#8c86e0';
  if(vis(0))for(let o=0;o<3;o++)line(0,Array.from({length:72},(_,a)=>ring(o,a/72*6.2832)),t,vis(0)*.8,2,true);
  if(vis(1)){const e=1+st.p1*.35,h=hex.map(p=>p.map(c=>c*e));for(let a=0;a<6;a++){line(1,[h[a],h[(a+1)%6]],t,vis(1),S*.04);line(1,[h[a],h[a+6]],t,vis(1),S*.04)}}
  if(vis(2))for(let r=0;r<11;r++){const q=(r+.5)/11,a=q*9.4+t*.5+st.p2*3,y=(q-.5)*2.05,R=.42*(1+st.p2*.55),c=Math.cos(a)*R,z=Math.sin(a)*R;line(2,[[c,y,z],[-c,y,-z]],t,vis(2),3)}
  for(const it of items){const i=it.i,a=at(k,i,t),u=ss(f*1.5-delay[i]*.5);let[x,y,z,r]=a;
    if(u>0){const B=at(k+1,i,t),b=Math.sin(u*Math.PI),dx=B[0]-x,dy=B[1]-y;x+=dx*u+far[i][0]*b*S*.5;y+=dy*u+far[i][1]*b*S*.4;z+=(B[2]-z)*u;r+=(B[3]-r)*u}
    if(st.intro<1){const v=ss(st.intro*1.6-delay[i]*.6);x=A[0].x+far[i][0]*W*(1-v)+(x-A[0].x)*v;y+=far[i][1]*H*(1-v);r*=.3+.7*v}
    if(!calm){const px=x-m.x,py=y-m.y,d=Math.hypot(px,py),R=Math.min(S*.42,130);if(d<R&&d>0){const h=(1-d/R)**2*R*.42;x+=px/d*h;y+=py/d*h}}
    it.a=W<900?1-.76*Math.sin(Math.min(1,Math.max(0,u))*Math.PI)**.6:1;it.x=x;it.y=y;it.z=z;it.r=Math.max(r,.5)}
  for(const p of items.slice().sort((a,b)=>a.z-b.z)){const r=p.r*1.05;g.globalAlpha=p.a;if(p.y>-r&&p.y<H+r)g.drawImage(SPR[fac[p.i]],p.x-r,p.y-r,2*r,2*r)}
}
measure();cur=target();new ResizeObserver(()=>{measure();ScrollTrigger.refresh()}).observe(document.body);addEventListener('resize',measure);document.fonts.ready.then(measure);
gsap.ticker.add(t=>draw(calm?1:t));

/* ---------- Navigimi ---------- */
const top_=$('#top'),mb=$('#mb'),menu=o=>{top_.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'Mbylle':'Menyja'};let last=scrollY;
addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-last)<6)return;top_.classList.toggle('away',y>last&&y>120);top_.classList.toggle('solid',y>120);if(y>last)menu(false);last=y},{passive:true});
top_.addEventListener('focusin',()=>top_.classList.remove('away'));mb.onclick=()=>menu(!top_.classList.contains('open'));$$('#menu a').forEach(a=>a.addEventListener('click',()=>menu(false)));addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* ---------- Lëvizjet e tekstit ---------- */
if(!calm){
  gsap.to(st,{intro:1,duration:2,ease:'power2.out'});
  document.fonts.ready.then(()=>{
    gsap.from(SplitText.create('h1',{type:'lines',mask:'lines',linesClass:'li'}).lines,{yPercent:110,duration:1.1,ease:'expo.out',stagger:.1});
    gsap.from('.intro>*',{opacity:0,y:18,duration:.8,ease:'expo.out',stagger:.09,delay:.45});
    gsap.fromTo(SplitText.create('#metoda blockquote',{type:'words'}).words,{opacity:.25},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:'#metoda blockquote',start:'top 78%',end:'bottom 55%',scrub:.4}})});
  const n={v:0},el=$('#n');gsap.to(n,{v:165,duration:1.6,ease:'expo.out',onUpdate:()=>el.textContent=Math.round(n.v),scrollTrigger:{trigger:el,start:'top 85%',once:true}});
  gsap.from('.rec .pen',{rotation:-14,scale:.6,opacity:0,duration:.8,ease:'back.out(2)',scrollTrigger:{trigger:'.rec',start:'top 70%',once:true}});
}
/* ---------- Pyetjet: forma pranë pyetjes reagon ---------- */
const quiz=(id,k,yes,no)=>{const b=$(id);b.querySelectorAll('button').forEach(x=>x.onclick=()=>{b.querySelectorAll('button').forEach(y=>y.className='');const ok='ok'in x.dataset;x.className=ok?'ok':'no';b.querySelector('output').textContent=ok?yes:no;if(calm)return;
  if(ok)gsap.timeline({overwrite:true}).to(st,{['p'+k]:1,duration:.45,ease:'power3.out'}).to(st,{['p'+k]:0,duration:1.5,ease:'elastic.out(1,.45)'});else gsap.fromTo(st,{['x'+k]:-26},{['x'+k]:0,duration:.9,ease:'elastic.out(1,.22)'})})};
quiz('#qk',1,'Saktë. Masa molare e ujit është 18 g/mol, prandaj 36 : 18 = 2 mol.','Jo ende. Gjej masën molare të ujit (2 · 1 + 16), pastaj pjesëto 36 g me të.');
quiz('#qb',2,'Saktë. Pa dritë fotosinteza ndalet, por frymëmarrja qelizore vazhdon dhe ka nevojë për oksigjen.','Jo ende. Oksigjeni çlirohet gjatë fotosintezës, dhe ajo kërkon dritë.');

/* ---------- Regjistrimi ---------- */
const msg=()=>{const n=$('#emri').value.trim(),t=`Përshëndetje RINAS! ${n?`Unë jam ${n}. `:''}Dua të regjistrohem në kursin e ${$('[name=k]:checked').value}. Qyteti: ${$('#qyteti').value}. A mund të më tregoni orarin dhe çmimin?`;$('#bubble').textContent=t;$('#wa').href=contact.whatsapp+'?text='+encodeURIComponent(t)};
const city=c=>{$('#qyteti').value=c;msg()};
$('#f').addEventListener('input',msg);$('#f').addEventListener('submit',e=>e.preventDefault());
$('#pick').addEventListener('submit',e=>{e.preventDefault();city($('#q0').value);$('#regjistrimi').scrollIntoView();$('#emri').focus({preventScroll:true})});
$$('[data-city]').forEach(a=>a.addEventListener('click',()=>city(a.dataset.city)));msg();
