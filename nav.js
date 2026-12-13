(function(){var w=document.querySelector('header.top .wrap');if(!w)return;
var L=[['/','الرئيسية'],['industries.html','الصناعات والتصاميم'],['systems.html','الأنظمة والتطبيقات'],['services.html','الخدمات'],['pricing.html','الباقات'],['about.html','من نحن'],['request.html','اطلب مشروعك']];
var st=document.createElement('style');
st.textContent='.bx-burger{width:42px;height:42px;background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:12px;cursor:pointer;position:relative;flex-shrink:0;margin-inline-start:8px;z-index:170}'
+'.bx-burger span{position:absolute;left:10px;right:10px;height:2px;background:var(--tx,#f0ebe2);border-radius:2px;transition:transform .32s cubic-bezier(.22,1,.36,1),opacity .22s ease,background-color .2s}'
+'.bx-burger span:nth-child(1){top:13px}.bx-burger span:nth-child(2){top:20px}.bx-burger span:nth-child(3){top:27px}'
+'.bx-burger.x span:nth-child(1){transform:translateY(7px) rotate(45deg);background:var(--gold,#c9a35c)}'
+'.bx-burger.x span:nth-child(2){opacity:0;transform:scaleX(.3)}'
+'.bx-burger.x span:nth-child(3){transform:translateY(-7px) rotate(-45deg);background:var(--gold,#c9a35c)}'
+'header.top{position:relative!important;background:transparent!important;border-bottom:0!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;padding:8px 12px 0}'
+'header.top .wrap{height:56px!important;max-width:1100px;padding:0 12px 0 10px!important;border:1px solid rgba(201,163,92,.38);border-radius:20px;background:rgba(12,11,9,.88);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 28px rgba(0,0,0,.35);gap:8px;justify-content:flex-start!important}'
+'header.top .logo{order:1;flex-shrink:0}header.top .logo img{width:34px;height:34px}header.top .logo{gap:9px}header.top .logo span{font-size:13.5px;white-space:nowrap;display:inline-block;text-align:center;line-height:1.15}header.top .logo small{color:var(--gold,#c9a35c)}header.top .logo small{font-size:8px;letter-spacing:2.2px}'
+'.bx-dv{order:2;width:1.5px;height:24px;background:linear-gradient(180deg,transparent,#c9a45c,transparent);flex-shrink:0}.bx-dv2{order:4}'
+'.bx-tag{order:3;flex:1;text-align:center;font-weight:700;font-size:11.5px;line-height:1.3;color:#f6f1e6;min-width:0;direction:rtl}.bx-tag b{font-family:Cairo,sans-serif;font-weight:800}'
+'header.top .dnav{order:3;display:none;flex:1;justify-content:center;margin:0}'
+'header.top .wrap>div{order:5;margin:0}header.top .wrap>div .btn{display:none}'
+'.bx-burger{margin-inline-start:0!important;width:38px!important;height:38px!important;border-radius:11px!important}.bx-burger span{left:9px!important;right:9px!important}.bx-burger span:nth-child(1){top:11px!important}.bx-burger span:nth-child(2){top:18px!important}.bx-burger span:nth-child(3){top:25px!important}.bx-tag{position:relative;padding-bottom:8px}.bx-tag::after{content:"";position:absolute;bottom:0;right:50%;width:48px;height:1.5px;border-radius:2px;background:linear-gradient(90deg,transparent,#c9a45c,transparent);opacity:.85;transform:translateX(50%) scaleX(0);animation:bxDraw 1.15s cubic-bezier(.22,.68,.26,1) .7s forwards}@keyframes bxDraw{to{transform:translateX(50%) scaleX(1)}}@media(prefers-reduced-motion:reduce){.bx-tag::after{animation:none;transform:translateX(50%) scaleX(1)}}.bx-tag br{display:none}.bx-tag{white-space:nowrap}@media(max-width:419px){.bx-tag{font-size:10px;letter-spacing:0}}'
+'@media(min-width:900px){header.top .dnav{display:flex}.bx-tag,.bx-dv2{display:none}header.top .wrap>div .btn{display:inline-flex}}'
+'.bx-veil{position:fixed;inset:0;z-index:150;background:rgba(8,7,5,.5);backdrop-filter:blur(7px);-webkit-backdrop-filter:blur(7px);opacity:0;visibility:hidden;transition:opacity .3s ease,visibility 0s .3s}'
+'.bx-veil.open{opacity:1;visibility:visible;transition:opacity .3s ease}'
+'.bx-menu{position:fixed;top:80px;left:14px;z-index:160;width:min(300px,76vw);background:#151310;border:1px solid rgba(201,163,92,.35);border-radius:20px;padding:14px 12px;box-shadow:0 30px 80px rgba(0,0,0,.65),0 0 0 1px rgba(0,0,0,.4);visibility:hidden;opacity:0;transform-origin:15% 0;transform:translateY(-16px) scale(.88);transition:transform .48s cubic-bezier(.3,1.45,.45,1),opacity .22s ease,visibility 0s .48s}'
+'.bx-menu.open{visibility:visible;opacity:1;transform:none;transition:transform .5s cubic-bezier(.3,1.45,.45,1) .03s,opacity .2s ease .03s,visibility 0s}'
+'.bx-menu a{display:block;font-size:18px;font-weight:800;padding:14px 16px;border-radius:12px;color:var(--tx,#f0ebe2);text-decoration:none;opacity:0;transform:translateY(14px);transition:opacity .26s ease,transform .46s cubic-bezier(.34,1.56,.64,1),background .2s,color .2s}'
+'.bx-menu a:hover{background:rgba(201,163,92,.1);color:var(--gold,#c9a35c)}'
+'.bx-menu a:last-child{color:var(--gold,#c9a35c)}'
+'.bx-menu.open a{opacity:1;transform:none}'
+'.bx-menu.open a:nth-child(1){transition-delay:.14s}.bx-menu.open a:nth-child(2){transition-delay:.19s}.bx-menu.open a:nth-child(3){transition-delay:.24s}.bx-menu.open a:nth-child(4){transition-delay:.29s}.bx-menu.open a:nth-child(5){transition-delay:.34s}.bx-menu.open a:nth-child(6){transition-delay:.39s}.bx-menu.open a:nth-child(7){transition-delay:.44s}';
document.head.appendChild(st);
var b=document.createElement('button');b.className='bx-burger';b.setAttribute('aria-label','القائمة');b.setAttribute('aria-expanded','false');b.innerHTML='<span></span><span></span><span></span>';
var v=document.createElement('div');v.className='bx-veil';v.setAttribute('aria-hidden','true');
var m=document.createElement('div');m.className='bx-menu';m.setAttribute('aria-hidden','true');
var lg=w.querySelector('.logo');if(lg){var d1=document.createElement('i');d1.className='bx-dv';var tg=document.createElement('span');tg.className='bx-tag';tg.innerHTML='الذراع التقني لـ<br><b>Black X Group</b>';var d2=document.createElement('i');d2.className='bx-dv bx-dv2';lg.after(d1,tg,d2)}
m.innerHTML=L.map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>'}).join('');
document.body.appendChild(v);document.body.appendChild(m);
var btn=w.querySelector('.btn');var wrap=document.createElement('div');wrap.style.cssText='display:flex;align-items:center';
if(btn){btn.href='request.html';btn.textContent='اطلب مشروعك';wrap.appendChild(btn)}
wrap.appendChild(b);w.appendChild(wrap);
function op(o){m.classList.toggle('open',o);v.classList.toggle('open',o);b.classList.toggle('x',o);b.setAttribute('aria-expanded',o);m.setAttribute('aria-hidden',!o)}
b.addEventListener('click',function(){op(!m.classList.contains('open'))});
v.addEventListener('click',function(){op(false)});
m.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){op(false)})});
})();
