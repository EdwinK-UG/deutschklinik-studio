// The places and performances for the step-by-step lessons.
// Every performance is a render of Deutschklinik's own 3D cast: [frame width, frames, loops].
'use strict';
const LivStage=(()=>{
const pi=Math.PI,{sin,cos,min,max,floor,abs}=Math,W=1040,H=585,FPS=12,FH=460;
const SHEETS={"opa-yawn":[520,54,0],"opa-tired":[400,36,1],"opa-belly":[400,36,1],"opa-hungry":[400,36,1],"opa-me":[400,36,0],"opa-there":[560,36,0],"opa-knead":[400,36,1],"opa-sip":[400,36,0],"opa-order":[520,36,0],"opa-proud":[520,36,0],"opa-look":[520,36,1],"opa-wow":[520,42,0],"liv-you":[400,36,0],"liv-there":[560,36,0],"liv-aside":[400,36,0],"liv-hold":[400,36,1],"liv-wave":[520,36,0],"huber-ask":[400,36,0],"huber-hide":[400,36,1],"huber-there":[560,36,0],"huber-cake":[400,36,1],"mia-psst":[400,36,0],"mia-cheer":[400,36,1],"lena-clap":[400,36,1],"lena-hide":[400,36,1],"anton-wave":[520,36,0],"ben-wave":[520,36,0],"berger-hat":[400,36,0],"opa-idle":[400,36,1],"liv-idle":[400,36,1],"huber-idle":[400,36,1]};
const cl=(x,a=0,b=1)=>max(a,min(b,x)),sm=x=>(x=cl(x),x*x*(3-2*x)),seg=(t,a,b)=>sm((t-a)/(b-a));
const navy='#172453',ink='#5b3a24',cream='#fffaf0',yellow='#ffbf32',red='#e5533d';
const images=new Map();
function image(name,ready){
  let a=images.get(name);
  if(!a){a=new Image();a.src='spiel/'+name+'.webp';images.set(name,a);if(images.size>14)images.delete(images.keys().next().value);}
  if(!a.naturalWidth&&ready)a.addEventListener('load',ready,{once:true});
  return a.naturalWidth?a:null;
}
let c;
const at=(x,y,s=1,r=0)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(s,s)},back=()=>c.restore();
const grad=(x,y,u,v,...k)=>{const g=c.createLinearGradient(x,y,u,v);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));return g};
const box=(x,y,w,h,f,r=0,s,d=3)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=d;c.stroke()}};
const oval=(x,y,a,b,f,s,d=3)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,pi*2);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=d;c.stroke()}};
const shape=(f,p,s,d=3)=>{const q=new Path2D(p);if(f){c.fillStyle=f;c.fill(q)}if(s){c.strokeStyle=s;c.lineWidth=d;c.lineJoin='round';c.lineCap='round';c.stroke(q)}};
const line=(x,y,u,v,f,d=3)=>{c.beginPath();c.lineCap='round';c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=f;c.lineWidth=d;c.stroke()};
const text=(s,x,y,z=32,f=navy,w=800,font='inter, system-ui, sans-serif')=>{c.textAlign='center';c.textBaseline='middle';c.fillStyle=f;c.font=w+' '+z+'px '+font;c.fillText(s,x,y)};
const glow=(x,y,r,k)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,k);g.addColorStop(1,k.slice(0,7)+'00');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)};
const steam=(x,y,t,s=1)=>{for(let i=0;i<3;i++){const u=(t*.42+i/3)%1;c.globalAlpha=.55*sin(u*pi);shape(null,`M${x+(i-1)*13*s},${y-u*58*s} q${9*s*sin(t*2+i)},${-11*s} 0,${-22*s} t0,${-20*s}`,'#ffffff',5*s);c.globalAlpha=1}};

// ---- things
function cup(x,y,s=1,t=0,hot=true){at(x,y,s);oval(0,3,58,10,'#00000018');oval(0,0,54,10,'#fff','#c9b8a2',2);shape(null,'M32,-42 q30,0 26,20 q-4,16 -30,12','#fffaf0',9);shape(grad(-36,0,36,0,'#fffdf7','#f3e6d0'),'M-37,-52 L37,-52 Q35,-8 20,-3 L-20,-3 Q-35,-8 -37,-52Z');box(-36,-36,71,9,red);oval(0,-52,37,8,'#fff');oval(0,-51,31,6,'#5b3218');back();if(hot)steam(x,y-62*s,t,s)}
function roll(x,y,s=1){at(x,y,s);oval(0,2,45,24,'#d98a3d');oval(0,-4,42,21,'#f0b060');oval(-8,-11,22,8,'#f9cf8d');shape(null,'M-20,-14 q18,9 40,2','#c9762b',4);back()}
function plate(x,y,s=1){at(x,y,s);oval(0,7,112,23,'#00000014');oval(0,0,108,25,'#fffdf8','#d8cdbf',3);oval(0,-2,70,14,'#f3ebdf');back()}
function cake(x,y,s=1,t=0){at(x,y,s);oval(0,4,122,19,'#fff','#cbbba7',2);box(-94,-70,188,72,'#f7c9b7',16);box(-94,-40,188,13,'#fff3dc');shape('#fff6e6','M-94,-58 Q-94,-84 -70,-84 L70,-84 Q94,-84 94,-58 q-12,18 -24,0 q-12,24 -24,0 q-12,16 -23,0 q-12,24 -23,0 q-12,16 -24,0 q-12,24 -23,0 q-14,16 -27,0Z');for(let i=-2;i<3;i++){box(i*33-5,-122,10,40,['#5b9be8',yellow,red,'#5cb98a','#5b9be8'][i+2],4);const f=1+.13*sin(t*11+i*2);glow(i*33,-133,38,'#ffd97099');at(i*33,-124,1,.07*sin(t*7+i));shape('#ffb52e',`M0,${-24*f} q12,14 0,23 q-12,-9 0,-23`);shape('#fff3b8',`M0,${-13*f} q6,8 0,12 q-6,-4 0,-12`);back()}back()}
function bubble(x,y,r,t,draw,dir=1){at(x,y+4*sin(t*1.7));oval(dir*-r*.95,r*.98,12,12,'#fff');oval(dir*-r*.72,r*.74,19,18,'#fff');for(const [a,b,q] of [[-.55,.1,.6],[.5,.16,.62],[0,-.32,.72],[0,.3,.66],[-.3,-.2,.6],[.36,-.22,.58]])oval(a*r,b*r,q*r,q*r*.86,'#fff');draw(r);back()}
function tag(s,x,y,hot){c.font='800 40px inter, system-ui, sans-serif';const w=c.measureText(s).width+52;at(x,y);box(-w/2,-34,w,72,'#17245326',36);shape(hot?'#335ce8':'#fff',`M-14,28 L14,28 L0,52Z`);box(-w/2,-38,w,70,hot?'#335ce8':'#fff',35);text(s,0,-3,40,hot?'#fff':navy);back()}
function plaque(s,x,y,t){at(x,y,1,.012*sin(t*1.1));line(0,-92,-70,-38,'#8a6a52',3);line(0,-92,70,-38,'#8a6a52',3);oval(0,-93,6,6,'#6d5140');box(-104,-40,208,86,'#a56b44',14);box(-95,-31,190,68,'#fff6e2',9);text(s,0,5,48,navy,800,'Georgia, serif');back()}
function heart(x,y,s,f='#ee5a5f'){at(x,y,s);shape(f,'M0,34 C-60,-6 -34,-46 0,-20 C34,-46 60,-6 0,34Z');back()}
function clock(x,y,s,h,m,t){at(x,y,s);oval(0,0,54,54,'#fff','#7d5a48',9);for(let i=0;i<12;i++)line(43*sin(i*pi/6),-43*cos(i*pi/6),38*sin(i*pi/6),-38*cos(i*pi/6),'#b9a48f',4);const a=(h+m/60)*pi/6,b=m*pi/30;line(0,0,23*sin(a),-23*cos(a),navy,7);line(0,0,35*sin(b),-35*cos(b),navy,5);const k=floor(t)*pi/30+pi/30*seg(t%1,0,.12);line(0,0,37*sin(k),-37*cos(k),red,2);oval(0,0,5,5,red);back()}
function bird(x,y,s,t){at(x,y,s);const f=sin(t*7)*8;shape(null,`M-15,${-f} Q-7,-7 0,0 Q7,-7 15,${-f}`,'#5b6f94',4);back()}
function windowView(x,y,w,h,t,sky,sun){c.save();c.beginPath();c.roundRect(x,y,w,h,14);c.clip();c.fillStyle=grad(0,y,0,y+h,...sky);c.fillRect(x,y,w,h);if(sun){glow(x+w*.62,y+h*.72-6*sin(t*.12),130,'#fff0b4dd');oval(x+w*.62,y+h*.72,27,27,'#ffd876')}for(let i=0;i<2;i++){const u=x-60+((i*170+t*5)%(w+120));for(const [a,b,r] of [[-20,0,14],[2,-7,20],[22,0,13]])oval(u+a,y+36+i*30+b,r,r*.7,'#ffffffb5')}oval(x+w*.2,y+h+8,w*.55,56,'#8cc28e');oval(x+w*.85,y+h+16,w*.5,62,'#74b184');bird(x+((t*19)%(w+80))-40,y+44+8*sin(t),.6,t);c.restore();box(x,y,w,h,null,14,'#fffaf0',13);line(x+w/2,y+5,x+w/2,y+h-5,'#fffaf0',9);line(x+5,y+h*.5,x+w-5,y+h*.5,'#fffaf0',9);box(x-17,y+h+3,w+34,17,'#fffaf0',6)}
const curtain=(x,y,w,h,t,f,side)=>{const s=3*sin(t*.8+x);shape(f,`M${x},${y} L${x+w},${y} Q${x+w*(side>0?.95:.55)+s},${y+h*.5} ${x+w*(side>0?1:.62)+s},${y+h} L${x+(side>0?w*.38:0)+s},${y+h} Q${x+(side>0?w*.45:w*.05)},${y+h*.5} ${x},${y}Z`)};
const floorAt=(y,a,b)=>{c.fillStyle=grad(0,y,0,H,a,b);c.fillRect(0,y,W,H-y);box(0,y-13,W,14,'#fffaf0cc')};
const wall=(a,b)=>{c.fillStyle=grad(0,0,0,H,a,b);c.fillRect(0,0,W,H)};
const table=(y,cloth)=>{box(-20,y,W+40,H-y+20,grad(0,y,0,H,'#c98a54','#a5673a'));box(-20,y,W+40,13,'#e0a76f');if(cloth){for(let i=0;i<14;i++)box(150+i*53,y,53,H-y,i%2?'#fffaf0':'#e9736a');for(let j=0;j<3;j++)box(150,y+18+j*40,742,20,'#ffffff55')}};

// ---- places: [behind the people, in front of them]
const places={
  bedroom:[t=>{wall('#f3d9cf','#f8e8d8');for(let i=0;i<9;i++)for(let j=0;j<5;j++)oval(60+i*118+(j%2)*59,50+j*82,5,5,'#e9bfae');floorAt(468,'#d8a877','#b98558');windowView(82,62,226,232,t,['#8fa9e0','#f5c1ae','#ffe2ab'],true);curtain(52,42,84,284,t,'#7f9fd6',-1);curtain(256,42,84,284,t,'#7f9fd6',1);box(38,34,316,15,'#a56b44',7);clock(502,122,1.05,5,58,t);
      box(392,262,30,240,'#a5673a',9);box(392,292,268,190,'#c07f4e',20);box(414,330,260,130,'#fffdf7',26);box(428,322,130,66,'#ffffff',26,'#e7ddcf',3)},
    t=>{shape('#6f94d2',`M392,${520} Q420,400 560,410 Q820,392 1060,452 L1060,600 L392,600Z`);shape(null,'M404,492 Q440,430 566,436 Q820,420 1050,480','#a8c1ea',10)}],
  graz:[t=>{wall('#8fd0f5','#eaf7ff');glow(850,86,150,'#fff6c9ee');oval(850,86,34,34,'#ffe48c');for(let i=0;i<3;i++){const u=(i*380+t*9)%1240-100;for(const [a,b,r] of [[-38,0,22],[0,-12,33],[36,0,21]])oval(u+a,88+i*34+b,r,r*.72,'#ffffffdd')}
      oval(180,470,360,150,'#9bcf9d');oval(330,400,250,180,'#6fae78');for(let i=0;i<14;i++)oval(130+i*31,318+34*abs(sin(i*2.1))+abs(i-6)*7,25,27,i%2?'#5a9c6b':'#7cba7d');
      at(332,240);box(-44,-108,88,112,'#fff4dc',3,'#c9ab86',3);box(-60,-128,120,28,'#9a5a3c',4);shape('#8a4b34','M-58,-128 L58,-128 L22,-190 L-22,-190Z');box(-13,-222,26,34,'#fff4dc',3);shape('#8a4b34','M-20,-222 L20,-222 L0,-254Z');oval(0,-62,36,36,'#fffdf5','#7a4a35',5);const a=t*.05+2;line(0,-62,27*sin(a),-62-27*cos(a),navy,5);line(0,-62,15*sin(2.2),-62-15*cos(2.2),'#c99a2e',6);back();
      for(let i=0;i<9;i++){at(-10+i*70,452);box(-33,-66-(i%3)*15,66,120,['#f7d9a8','#f3b79b','#fdeec9','#c9dcb7'][i%4],2);shape('#c4623f',`M-40,${-66-(i%3)*15} L40,${-66-(i%3)*15} L0,${-104-(i%3)*15}Z`);for(const u of [-15,7])box(u,-46-(i%3)*15,11,17,'#7b93b8',2);back()}
      c.fillStyle=grad(0,468,0,H,'#86bf78','#5e9f5f');c.fillRect(0,468,W,120);bird((t*34)%1200-60,150+12*sin(t),1,t);bird((t*34)%1200-116,176+10*sin(t+1),.8,t+.4)},
    t=>{at(196,492);box(-9,-8,18,120,'#94623e');box(-122,-74,244,82,'#fffdf5',12,'#3f7f58',8);text('GRAZ',0,-32,48,'#2f6b48',850);back()}],
  bakery:[t=>{wall('#f6dcb4','#fbeccf');box(0,0,W,40,'#a75f39');for(let i=0;i<14;i++)shape(i%2?'#fff5df':'#de6b52',`M${i*80-20},36 h80 v34 q-40,38 -80,0Z`);
      for(let j=0;j<2;j++){const y=214+j*108;for(let i=0;i<6;i++){if(j)roll(92+i*66,y-16,.7);else{at(98+i*66,y-24);box(-27,-13,54,34,'#cf8440',15);box(-24,-14,48,25,'#e7a65c',13);for(const u of [-11,2,15])line(u,-9,u-7,5,'#b56d2e',3);back()}}box(48,y,416,13,'#9a5d37',4)}
      box(700,150,310,330,'#a9583e',22);box(722,172,266,308,'#bf6d4f',14);for(let i=0;i<12;i++)box(726+(i%4)*66,176+floor(i/4)*36,58,29,'#c97c5c',4);const f=.75+.25*sin(t*5.3)*sin(t*3.1);shape('#381d16','M762,420 L762,352 Q855,262 948,352 L948,420Z');glow(855,398,150,'#ff9d3cb0');for(let i=0;i<5;i++){const h=(38+18*sin(t*6+i*2))*(.8+.3*f);shape(i%2?'#ffcf4d':'#ff8a35',`M${792+i*28},418 q${-6+5*sin(t*4+i)},${-h*.6} 14,${-h} q22,${h*.5} 14,${h}Z`)}},
    t=>{box(-20,462,W+40,150,grad(0,462,0,H,'#f1d5ad','#d5a771'));box(-20,462,W+40,14,'#fff1d6');const p=max(0,sin(t*5.6));at(516,474);oval(0,8,190,17,'#ffffff90');shape('#fbe6c0',`M${-104-13*p},8 Q${-94-9*p},${-54+21*p} 0,${-58+21*p} Q${94+9*p},${-54+21*p} ${104+13*p},8Z`,'#dfb981',3);back();for(let i=0;i<5;i++)oval(150+i*37,488+(i%2)*13,3,2,'#fff');box(846,418,86,60,'#e2c092',12);box(858,398,62,28,'#fffaf0',9);text('Mehl',889,450,23,ink,800)}],
  kitchen:[t=>{wall('#dcebd9','#f4f5e4');for(let j=0;j<4;j++)for(let i=0;i<9;i++)box(i*118+4,300+j*46,111,40,'#ffffff66',6);windowView(66,58,232,206,t,['#9fd4f7','#e2f3ff'],false);box(430,78,532,16,'#a56b44',5);const mugs=[red,'#5b9be8',yellow,'#5cb98a'];for(let i=0;i<4;i++){at(480+i*66,78);box(-21,-42,42,40,mugs[i],8);shape(null,'M21,-33 q17,0 14,15 q-2,10 -15,8',mugs[i],6);back()}at(808,78);box(-34,-60,68,58,'#c9e3ee',9);box(-37,-72,74,15,'#8b5a3c',5);back();at(904,78);shape('#7bb87a','M-6,-28 q-44,-26 -28,-60 q28,12 30,48 q-4,-50 26,-60 q14,34 -16,72Z');box(-24,-32,48,31,'#d9774f',5);back()},null],
  door:[(t,shot)=>{wall('#f7e3b5','#fdf2d4');floorAt(478,'#c98f63','#a86f49');if(!shot.plain){box(82,96,132,166,'#fffdf5',8,'#a56b44',10);at(148,184);oval(0,20,40,30,'#8fc18c');oval(-13,-9,16,18,'#f2c39c');oval(17,-3,13,15,'#e9b088');back()}box(556,40,448,470,'#fffaf0',10);c.save();c.beginPath();c.rect(580,62,400,430);c.clip();box(580,62,400,430,grad(0,60,0,480,'#9fdcfb','#eaf8ff'));oval(700,480,190,84,'#8ecb8a');oval(930,486,170,96,'#74b97b');shape('#e3cba0','M700,500 L850,500 L806,414 L768,414Z');for(let i=0;i<7;i++){at(596+i*62,470,1,.05*sin(t*1.5+i));line(0,0,0,-28,'#5e9b5d',4);oval(0,-34,10,10,['#f06b6b','#ffd04f','#fff'][i%3]);oval(0,-34,4,4,'#e8932f');back()}bird(600+(t*24)%360,130+9*sin(t*1.2),.9,t);c.restore();shape('#b8644a','M556,58 L494,30 L494,540 L556,510Z');oval(508,296,8,10,yellow)},null],
  cafe:[t=>{wall('#5b8a8a','#87b3a7');box(0,310,W,200,'#4b7676');for(let i=0;i<12;i++)line(i*92,310,i*92,500,'#416a6a',4);at(520,128);box(-176,-94,352,190,'#33443f',12,'#a56b44',11);text('Café',0,-52,44,'#fff6de',700,'Georgia, serif');text('Kaffee',-42,6,30,'#fff6de',650);text('Tee',-66,50,30,'#fff6de',650);cup(108,42,.55,t);back();for(const x of [120,920]){line(x,0,x,78+3*sin(t),'#33443f',4);shape('#ffd98a',`M${x-46},122 Q${x-40},76 ${x},76 Q${x+40},76 ${x+46},122Z`);glow(x,146,130,'#ffe9a880')}},null],
  counter:[null,null],
  calendar:[t=>{wall('#d6e4f7','#f0f5fd');floorAt(490,'#cda07a','#ab7850');box(306,48,420,318,'#17245314',16);box(298,40,420,318,'#fff',16);box(298,40,420,74,red,16);box(298,90,420,24,red);text('Mai',508,78,40,'#fff')},null],
  party:[t=>{wall('#fbdcae','#fff1d2');floorAt(486,'#c98f63','#a86f49');windowView(66,92,206,196,t,['#9fd4f7','#e2f3ff'],false);for(let j=0;j<2;j++)for(let i=0;i<12;i++){const a=i/12,x=j*540-30+a*560,y=18+74*sin(pi*a),b=(i+1)/12,x2=j*540-30+b*560,y2=18+74*sin(pi*b);line(x,y,x2,y2,'#a56b44',3);at((x+x2)/2,(y+y2)/2,1,Math.atan2(y2-y,x2-x)+.07*sin(t*1.8+i));shape(['#e5533d','#ffbf32','#5b9be8','#5cb98a'][i%4],'M-17,0 L17,0 L0,34Z');back()}for(const [x,y,f,q] of [[404,176,'#5b9be8',0],[470,142,'#e5533d',1],[964,170,'#5cb98a',2]]){const u=7*sin(t*1.3+q);line(x+u,y+46,x,y+150,'#94735b',2);oval(x+u,y,36,44,f);oval(x+u-12,y-15,8,12,'#ffffff80')}},null],
};
const confetti=t=>{for(let i=0;i<70;i++){const u=(i*.137+t*.16)%1,x=(i*173)%W+26*sin(t*2+i);at(x,u*(H+50)-30,1,t*3+i);box(-7,-4,14,8,['#e5533d','#ffbf32','#5b9be8','#5cb98a','#fff'][i%5],2);back()}};

// A performance runs once with its sentence, then the person keeps breathing and blinking.
function frameOf(name,t,playing){
  const [,n,loop]=SHEETS[name];
  if(loop){const p=2*(n-1),k=floor(t*FPS)%p;return k<n?k:p-k}
  const rest=n-4;
  if(playing!=null&&playing*FPS<rest)return floor(playing*FPS);
  const b=(t%3.4)*FPS;return b<3?rest+1+floor(b):rest;
}
function person(p,t,playing,ready){
  const [name,x,h,opt={}]=p,im=image(name,ready),w=SHEETS[name][0];if(!im)return;
  const k=frameOf(name,t+(opt.off||0),playing==null?null:playing-(opt.wait||0)<0?null:playing-(opt.wait||0)),s=h/FH,breath=1+.0055*sin(t*1.9+x);
  c.save();c.translate(x,(opt.y||H)+4);c.scale((opt.flip?-1:1)*s,s*breath);c.drawImage(im,(k%6)*w+2,floor(k/6)*FH+3,w-4,FH-4,-w/2+2,-FH+3,w-4,FH-4);c.restore();
}
function draw(ctx,shot,t,playing,ready){
  c=ctx;c.save();c.setTransform(ctx.canvas.width/W,0,0,ctx.canvas.height/H,0,0);c.clearRect(0,0,W,H);
  const [behind,front]=places[shot.place];behind&&behind(t,shot);
  shot.back?.(kit,t,playing);
  for(const p of shot.cast)person(p,t,playing,ready);
  front&&front(t);shot.front?.(kit,t,playing);
  if(shot.tag&&!shot.quiet)tag(shot.tag[0],shot.tag[1],shot.tag[2]+3*sin(t*2),true);
  c.restore();
}
const kit={plaque,cup,roll,plate,cake,bubble,tag,heart,clock,steam,confetti,table,seg,sm,cl,box:(...a)=>box(...a),oval:(...a)=>oval(...a),line:(...a)=>line(...a),text:(...a)=>text(...a),shape:(...a)=>shape(...a),glow:(...a)=>glow(...a),at,back,sin,cos,pi,floor};
return {draw,SHEETS,preload:names=>names.forEach(n=>image(n)),W,H};
})();
