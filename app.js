(function(){
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el,i){io.observe(el)});
var gl=document.querySelector('.glow');if(gl)addEventListener('pointermove',function(e){gl.style.left=e.clientX+'px';gl.style.top=e.clientY+'px'});
document.querySelectorAll('.cat').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.transform='perspective(700px) rotateY('+((x-.5)*-10)+'deg) rotateX('+((y-.5)*8)+'deg) translateY(-4px)'});c.addEventListener('pointerleave',function(){c.style.transform=''})});
var hl=document.querySelector('.herologo');addEventListener('scroll',function(){if(hl&&scrollY<600)document.querySelector('.hero').style.setProperty('--p',scrollY)},{passive:true});
})();
