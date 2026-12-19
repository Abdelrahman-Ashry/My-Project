/* القلب 3D والنجوم */
(function(){
var M=!!window.MOBILE;
var cv=document.getElementById('gl'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:!M,powerPreference:'high-performance'}),S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,50);C.position.z=6;
function rs(){R.setPixelRatio(Math.min(devicePixelRatio,M?1.5:2));R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}rs();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){rs();measure()},120)});
var sh=new THREE.Shape(),x=0,y=0;sh.moveTo(x+.25,y+.25);sh.bezierCurveTo(x+.25,y+.25,x+.2,y,x,y);sh.bezierCurveTo(x-.3,y,x-.3,y+.35,x-.3,y+.35);sh.bezierCurveTo(x-.3,y+.55,x-.15,y+.77,x+.25,y+.95);sh.bezierCurveTo(x+.6,y+.77,x+.8,y+.55,x+.8,y+.35);sh.bezierCurveTo(x+.8,y+.35,x+.8,y,x+.5,y);sh.bezierCurveTo(x+.35,y,x+.25,y+.25,x+.25,y+.25);
var g=new THREE.ExtrudeGeometry(sh,{depth:.28,bevelEnabled:true,bevelSize:.07,bevelThickness:.09,bevelSegments:M?3:6,curveSegments:M?12:24});g.center();g.rotateZ(Math.PI);
var H=new THREE.Mesh(g,(M?new THREE.MeshStandardMaterial({color:0xb98bff,emissive:0x3a1470,roughness:.3,metalness:.15}):new THREE.MeshPhysicalMaterial({color:0xb98bff,emissive:0x3a1470,roughness:.22,metalness:.15,clearcoat:1,clearcoatRoughness:.15})));S.add(H);
S.add(new THREE.AmbientLight(0xd9c2ff,.55));var l1=new THREE.PointLight(0xc9a8ff,2.2,20);l1.position.set(3,3,5);S.add(l1);var l2=new THREE.PointLight(0xffc9a8,1.6,20);l2.position.set(-4,-2,4);S.add(l2);
var cn=document.createElement('canvas');cn.width=cn.height=64;var cx=cn.getContext('2d'),gr=cx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,64,64);
var N=M?150:360,pos=new Float32Array(N*3),sp=[];for(var i=0;i<N;i++){pos[i*3]=(Math.random()-.5)*16;pos[i*3+1]=(Math.random()-.5)*10;pos[i*3+2]=(Math.random()-.5)*8-1;sp.push(.004+Math.random()*.01)}
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var P=new THREE.Points(pg,new THREE.PointsMaterial({map:new THREE.CanvasTexture(cn),size:.09,color:0xffe9cf,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending}));S.add(P);
var cur=[0,.7,1.3],mx=0,my=0;
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
var secs=[].slice.call(document.querySelectorAll('.ch')),tops=[],hs=[],docH=1,K=M?.1:.06,bar=document.getElementById('bar'),lastPr=-1;window.BOOST=1;
/* قياس الأقسام مرة واحدة بدل كل فريم (أخف بكتير على الموبايل) */
function measure(){for(var k=0;k<secs.length;k++){tops[k]=secs[k].offsetTop;hs[k]=secs[k].offsetHeight}docH=Math.max(1,document.body.scrollHeight-innerHeight)}
measure();addEventListener('load',measure);if(window.ResizeObserver)new ResizeObserver(measure).observe(document.body);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(measure);
function hk(s){return[+s.dataset.hx||0,+s.dataset.hy||0,+s.dataset.hs||1]}function sm(a){return a*a*(3-2*a)}
function tick(t){t*=.001;var m=innerWidth<760,vy=scrollY+innerHeight*.5,i=0;for(var k=0;k<secs.length;k++)if(tops[k]<=vy)i=k;
var f=Math.max(0,Math.min(1,(vy-tops[i])/hs[i])),a=hk(secs[i]),b=hk(secs[Math.min(i+1,secs.length-1)]),q=sm(f);
var tx=(a[0]+(b[0]-a[0])*q)*(m?.22:1),ty=(a[1]+(b[1]-a[1])*q)+(m?.9:0),ts=(a[2]+(b[2]-a[2])*q)*(m?.7:1);
cur[0]+=(tx-cur[0])*K;cur[1]+=(ty-cur[1])*K;cur[2]+=(ts-cur[2])*K;
var beat=REDUCE?1:1+.05*Math.pow(Math.sin(t*2.6),2)+(Math.sin(t*5.2)>.9?.03:0);
H.position.set(cur[0],cur[1],0);H.scale.setScalar(cur[2]*beat);H.rotation.y=REDUCE?0:t*(M?.6:.45)+i*.8+mx*.8;H.rotation.x=my*.5;
var p=pg.attributes.position;for(var j=0;j<N;j++){var yy=p.array[j*3+1]+sp[j]*BOOST;if(yy>5)yy=-5;p.array[j*3+1]=yy;p.array[j*3]+=Math.sin(t+j)*.0015}p.needsUpdate=true;
var pr=Math.max(0,Math.min(1,scrollY/docH));if(pr!==lastPr){lastPr=pr;bar.style.transform='scaleX('+pr+')'}
R.render(S,C);requestAnimationFrame(tick)}
requestAnimationFrame(tick);
})();
