/* التحميل + ظهور الرسائل */
(function(){
/* موبايل/لمس: نسخة أخف وأسرع من الأنيميشن */
window.MOBILE=matchMedia('(max-width:760px),(pointer:coarse)').matches;
window.REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!REDUCE)document.documentElement.classList.add('js');
document.querySelectorAll('[data-w]').forEach(function(p){var t=p.textContent.trim().split(/\s+/);p.innerHTML=t.map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join(' ');});
document.querySelectorAll('h1 span,.w').forEach(function(s){if(REDUCE){s.style.opacity=1;s.style.transform='none';s.style.filter='none'}});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('.msg').forEach(function(m){m.classList.add('in')})}})},{threshold:MOBILE?.05:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
/* الإطار الدوّار بيشتغل بس للكروت اللي على الشاشة */
var vo=new IntersectionObserver(function(e){e.forEach(function(x){x.target.classList.toggle('vis',x.isIntersecting)})},{rootMargin:'120px 0px'});
document.querySelectorAll('.ring').forEach(function(el){vo.observe(el)});
var n=0,pc=document.getElementById('pc'),t0=performance.now();
(function L(){var p=Math.min(1,(performance.now()-t0)/(MOBILE?800:2200));pc.textContent=Math.round(p*100)+'%';if(p<1)requestAnimationFrame(L);else document.body.classList.add('ready')})();
})();
