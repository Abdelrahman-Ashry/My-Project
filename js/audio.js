/* زرار Start والموسيقى */
(function(){
var ac,on=true,gn,btn=document.getElementById('snd');
function pad(){try{ac=new (window.AudioContext||window.webkitAudioContext)();gn=ac.createGain();gn.gain.value=0;gn.connect(ac.destination);[196,246.94,293.66,392].forEach(function(fq,k){var o=ac.createOscillator();o.type='sine';o.frequency.value=fq;var og=ac.createGain();og.gain.value=.05/(1+k*.3);o.connect(og);og.connect(gn);o.start()});gn.gain.linearRampToValueAtTime(.9,ac.currentTime+4)}catch(e){}}
document.getElementById('start').addEventListener('click',function(){document.body.classList.add('go');BOOST=2.5;pad()});
btn.addEventListener('click',function(){on=!on;btn.textContent=on?'الصوت: شغال':'الصوت: مكتوم';if(gn)gn.gain.linearRampToValueAtTime(on?.9:0,ac.currentTime+.4)});
})();
