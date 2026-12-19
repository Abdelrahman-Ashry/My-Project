/* التحميل + ظهور الرسائل */
(function(){
window.REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!REDUCE)document.documentElement.classList.add('js');
document.querySelectorAll('[data-w]').forEach(function(p){var t=p.textContent.trim().split(/\s+/);p.innerHTML=t.map(function(w,i){return '<span class="w" style="--i:'+i+'">'+w+'</span>'}).join(' ');});
document.querySelectorAll('h1 span,.w').forEach(function(s){if(REDUCE){s.style.opacity=1;s.style.transform='none';s.style.filter='none'}});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');x.target.querySelectorAll('.msg').forEach(function(m){m.classList.add('in')})}})},{threshold:.15});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var n=0,pc=document.getElementById('pc'),t0=performance.now();
(function L(){var p=Math.min(1,(performance.now()-t0)/2200);pc.textContent=Math.round(p*100)+'%';if(p<1)requestAnimationFrame(L);else document.body.classList.add('ready')})();
})();
