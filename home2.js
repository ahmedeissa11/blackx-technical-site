addEventListener('load',()=>{setTimeout(()=>{var p=document.getElementById('pre');if(p){p.classList.add('done');document.body.classList.remove('lock')}},1650)});
setTimeout(()=>{var p=document.getElementById('pre');if(p){p.classList.add('done');document.body.classList.remove('lock')}},3400);
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const ind=document.getElementById('ind');
if(ind){ind.innerHTML=G.map(([n,k])=>LIVE.includes(k)?`<a class="pc" href="/c/${k}" data-k="${k}"><img src="${GIMG[k]}" alt="${n}" loading="lazy"><i class="ov"></i><span class="tx"><b>${n}</b><span class="go">استكشف القوالب <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg></span></span></a>`:`<a class="pc soon" data-k="${k}"><img src="${GIMG[k]}" alt="${n}" loading="lazy"><i class="ov"></i><span class="bdg">قريباً</span><span class="tx"><b>${n}</b></span></a>`).join('')}

/* industries filter: tap to reveal every activity, pick one to filter the grid */
(function(){
var flt=document.getElementById('flt');if(!flt||!ind)return;
var btn=document.getElementById('fltBtn'),lab=document.getElementById('fltLab'),cnt=document.getElementById('fltCnt'),list=document.getElementById('fltList');
var ard=function(n){return String(n).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d]})};
var cur='all';
var CK='<svg class="ck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';
var tiles=[].slice.call(ind.querySelectorAll('a'));
function paint(){
  var i=0;
  tiles.forEach(function(a){
    var k=a.getAttribute('data-k');
    var show=cur==='all'||(cur==='live'&&LIVE.indexOf(k)>-1)||k===cur;
    a.classList.toggle('off',!show);a.classList.remove('pop');
    if(show){a.style.setProperty('--i',i++);void a.offsetWidth;a.classList.add('pop')}
  });
  cnt.textContent=ard(cur==='all'?G.length:(cur==='live'?LIVE.length:1));
}
list.innerHTML='<button class="row on" data-f="all" type="button">'+CK+'<span class="nm">الكل</span></button>'+
  '<button class="row" data-f="live" type="button">'+CK+'<span class="nm">المتاح الآن</span></button>'+
  G.map(function(g){var soon=LIVE.indexOf(g[1])<0;return '<button class="row'+(soon?' dim':'')+'" data-f="'+g[1]+'" type="button">'+CK+'<span class="nm">'+g[0]+'</span>'+(soon?'<small>قريباً</small>':'')+'</button>'}).join('');
list.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.row');if(!c)return;
  var f=c.getAttribute('data-f');
  if(f==='all'){cur='all';paint();list.querySelectorAll('.row').forEach(function(x){x.classList.toggle('on',x===c)});lab.textContent='كل الأنشطة';flt.classList.remove('open');btn.setAttribute('aria-expanded','false');return}
  if(f==='live'){cur='live';paint();list.querySelectorAll('.row').forEach(function(x){x.classList.toggle('on',x===c)});lab.textContent='المتاح الآن';flt.classList.remove('open');btn.setAttribute('aria-expanded','false');return}
  if(LIVE.indexOf(f)<0){flt.classList.remove('open');btn.setAttribute('aria-expanded','false');return}
  window.location.href='/c/'+f;
});
btn.addEventListener('click',function(){
  var open=flt.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));
});
document.addEventListener('click',function(e){if(flt.classList.contains('open')&&!flt.contains(e.target)){flt.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
})();

function fit2(){document.querySelectorAll('.shf').forEach(function(s){var f=s.querySelector('iframe');if(f){var k=s.clientWidth/1280;f.style.transform='scale('+k+')';f.style.height=(s.clientHeight/k)+'px'}});document.querySelectorAll('.cc .phw').forEach(function(s){var f=s.querySelector('iframe');if(f){var k=s.clientWidth/390;f.style.transform='scale('+k+')';f.style.height=(s.clientHeight/k)+'px'}})}
addEventListener('resize',fit2);addEventListener('load',fit2);setTimeout(fit2,500);

/* hero 3D phone carousel: drag/swipe to rotate, tap a side phone to focus, tap front phone to open */
(function(){
var st=document.querySelector('.stage');if(!st)return;
var phs=[].slice.call(st.querySelectorAll('.ph'));var n=phs.length;if(n<2)return;
var rot=1,frot=1,vel=0,tgt=null,drag=false,lx=0,downT=0,mv=0,raf=0,suppress=false,lrot=1e9,lastT=0,spin=false,lmvT=0;
phs.forEach(function(el){el.style.transition='none';el.style.left='50%';el.style.right='auto';el.style.top='0';var dm=document.createElement('i');dm.className='dim';el.appendChild(dm);el._dm=dm;el._zi=-999;el._do=-1;el._hw=el.offsetWidth/2});
function sp(){return Math.min(st.clientWidth*.36,190)}
function pos(i){var p=(i-rot)%n;if(p<-n/2)p+=n;if(p>n/2)p-=n;return p}
function meas(){phs.forEach(function(el){el._hw=el.offsetWidth/2})}
function render(){
  var s=sp();
  phs.forEach(function(el,i){
    var p=pos(i),a=Math.min(Math.abs(p),1.2);
    el.style.transform='translate3d('+(p*s-el._hw).toFixed(2)+'px,'+(a*46).toFixed(2)+'px,0) rotate('+(p*0).toFixed(2)+'deg) scale('+(1-a*.16).toFixed(3)+')';
    var z=10-Math.round(a*9);if(z!==el._zi){el._zi=z;el.style.zIndex=String(z)}
    var o=Math.round(Math.min(a,1)*.38*100)/100;if(o!==el._do){el._do=o;el._dm.style.opacity=String(o)}
  });
}
function loop(ts){
  if(!lastT)lastT=ts;var dt=Math.min(ts-lastT,50);lastT=ts;var dN=dt/16.667;
  if(drag){
    if(frot!==lrot){rot=frot;lrot=frot;render()}
    raf=requestAnimationFrame(loop);return
  }
  if(spin){
    rot+=vel*dN;vel*=Math.pow(.965,dN);
    if(Math.abs(vel)<.02){spin=false;tgt=Math.round(rot);vel=0}
    lrot=rot;render();raf=requestAnimationFrame(loop);return
  }
  {
    if(tgt==null)tgt=Math.round(rot);
    vel+=(tgt-rot)*.032*dN;vel*=Math.pow(.885,dN);rot+=vel;
    if(Math.abs(vel)<.00035&&Math.abs(tgt-rot)<.0008){rot=tgt;vel=0;raf=0;lastT=0;render();return}
  }
  lrot=rot;render();raf=requestAnimationFrame(loop);
}
function kick(){if(!raf)raf=requestAnimationFrame(loop)}
function focus(i){var d=(i-rot)%n;if(d<-n/2)d+=n;if(d>n/2)d-=n;tgt=rot+d;vel=0;spin=false;kick()}
st.addEventListener('pointerdown',function(e){
  drag=true;spin=false;mv=0;lx=e.clientX;downT=e.timeStamp;lmvT=e.timeStamp;vel=0;tgt=null;frot=rot;lastT=0;lrot=1e9;
  st.classList.add('grabbing');
  if(st.setPointerCapture){try{st.setPointerCapture(e.pointerId)}catch(_){}}
  kick();
});
st.addEventListener('pointermove',function(e){
  if(!drag)return;
  var dx=e.clientX-lx;lx=e.clientX;mv+=Math.abs(dx);
  var now=e.timeStamp,mdt=Math.max(now-lmvT,1);lmvT=now;
  frot-=dx/sp();
  var inst=-(dx/sp())*(16.7/mdt);
  vel=vel*.6+inst*.4;
  kick();
});
function up(e){
  if(!drag)return;drag=false;st.classList.remove('grabbing');
  if(mv<8&&e.timeStamp-downT<400){
    var a=e.target.closest&&e.target.closest('.ph');
    if(a){var i=phs.indexOf(a);
      if(Math.abs(pos(i))<.3){suppress=false;tgt=Math.round(rot);kick();return}
      suppress=true;focus(i);return;
    }
  }
  suppress=mv>=8;
  vel=Math.max(-.28,Math.min(.28,vel));
  if(Math.abs(vel)>.03){spin=true;tgt=null}
  else tgt=Math.round(rot+vel*7);
  lastT=0;lrot=1e9;kick();
}
st.addEventListener('pointerup',up);
st.addEventListener('pointercancel',function(){if(drag){drag=false;st.classList.remove('grabbing');tgt=Math.round(rot);lastT=0;kick()}});
st.addEventListener('click',function(e){if(suppress){e.preventDefault();e.stopPropagation();suppress=false}},true);
addEventListener('resize',function(){meas();render()});
meas();render();
})();
