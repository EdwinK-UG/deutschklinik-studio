// Optional illustration for the pronoun practice. Only loaded on request.
// The scene owns its canvas, resources and input. No shared film/player state.
import * as T from './renderer.mjs';

function group(parent,x=0,y=0,z=0){
  const g=new T.Group();
  g.position.set(x,y,z);parent.add(g);return g;
}
function workshop(scene) {
  const ball=new T.SphereGeometry(1,24,16);
  const paints=new Map();
  function piece(parent,geometry,color,x,y,z){
    if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({color,roughness:.88}));
    const m=new T.Mesh(geometry,paints.get(color));
    m.position.set(x,y,z);parent.add(m);return m;
  }
  function oval(p,color,x,y,z,a,b,c){
    const obj=piece(p,ball,color,x,y,z);obj.scale.set(a,b,c);return obj;
  }
  function spindle(p,c,x,y,z,r,s,h){
    return piece(p,new T.CylinderGeometry(r,s,h,36),c,x,y,z);
  }
  function stroke(p,c,r,...pts){
    const curve=new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v)));
    return piece(p,new T.TubeGeometry(curve,12,r,7,false),c,0,0,0);
  }
  function shade(p,x,y,z,rx,rz) {
    const c=document.createElement('canvas');c.width=c.height=128;
    const ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#56270a7a');g.addColorStop(.55,'#56270a32');g.addColorStop(1,'#56270a00');
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
    const o=new T.Mesh(new T.PlaneGeometry(2*rx,2*rz),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,depthWrite:false}));
    o.rotation.x=-Math.PI/2;o.position.set(x,y,z);p.add(o);
  }
  const stand=group(scene,.47,0,0);
  const nut=0xaa5f37,honey=0xe8a762,fur=0xcb682f,cream=0xffedcf,rust=0x8c4321,ink=0x282829;
  shade(stand,0,.001,0,.47,.35);
  for(const x of [-1,1]) for(const z of [-1,1]){
    const wood=spindle(stand,nut,x*.159,.27,z*.159,.023,.017,.54);
    wood.rotation.z=x*.11;wood.rotation.x=-z*.11;
  }
  spindle(stand,nut,0,.497,0,.257,.25,.065);
  spindle(stand,honey,0,.545,0,.29,.29,.055);
  spindle(stand,0x266962,0,.585,0,.25,.255,.045);
  shade(stand,0,.61,0,.26,.23);
  const cat=group(stand,0,.608,0),head=group(cat,0,.41,.035);
  oval(cat,fur,0,.218,-.014,.155,.224,.137);
  oval(cat,cream,0,.25,.055,.106,.15,.079);
  const eyes=[];
  for(const sign of [-1,1]){
    oval(cat,fur,sign*.123,.099,-.02,.082,.102,.117);
    oval(cat,fur,sign*.067,.153,.09,.049,.146,.052);
    for(let i=0;i<2;i++)oval(cat,rust,sign*.069,.084+i*.036,.127,.038,.009,.015);
    oval(cat,cream,sign*.067,.036,.124,.061,.037,.071);
    const ear=group(head,sign*.11,.105,0);
    ear.rotation.z=-sign*.3;
    oval(ear,fur,0,.018,0,.064,.063,.045);
    spindle(ear,fur,0,.05,0,.008,.069,.128).scale.z=.78;
    spindle(ear,0xe2967c,0,.043,.029,.003,.049,.097).scale.z=.49;
    const eye=group(head,.075*sign,0,.137);eyes.push(eye);
    oval(eye,ink,0,.003,0,.032,.036,.018);
    oval(eye,0x89a45f,0,.001,.003,.029,.032,.019);
    oval(eye,ink,0,.004,.008,.019,.029,.019);
    oval(eye,0xffffff,-.009,.018,.026,.006,.006,.004);
    oval(head,cream,.035*sign,-.051,.143,.048,.041,.022);
    for(let i=0;i<2;i++){
      oval(head,rust,.151*sign,.006-i*.027,.073,.025,.01,.03).rotation.z=sign*.18;
      stroke(head,0x764929,.0018,[sign*.05,-.057-i*.014,.161],[sign*.125,-.048-i*.027,.17],[sign*.202,-.043-i*.044,.137]);
    }
    stroke(head,ink,.0026,[0,-.059,.17],[sign*.016,-.072,.17],[sign*.034,-.066,.166]);
  }
  oval(head,0xe48b44,0,0,0,.179,.143,.153);
  for(const i of [-1,0,1])oval(head,rust,i*.038,.095,.105,.013,.049,.012).rotation.x=-.68;
  oval(head,0x76392f,0,-.039,.169,.019,.014,.013);
  spindle(cat,0x307b77,0,.315,0,.135,.146,.04);
  oval(cat,0xeeb746,0,.285,.144,.022,.023,.009);
  const tail=group(cat,.121,.072,-.053);
  stroke(tail,fur,.032,[0,0,0],[.143,.062,-.063],[.172,.21,-.063],[.207,.267,-.02]);
  stroke(tail,cream,.032,[.207,.267,-.02],[.23,.282,.007],[.24,.29,.026]);
  oval(tail,cream,.24,.29,.026,.032,.032,.032);
  // A few stems in a clay pot on either side of the wooden stool.
  for(const [x,y,z,scale] of [[-1.02,0,-.4,1.38],[1.03,0,-.5,.89]]){
    const pot=group(scene,x,y,z);pot.scale.setScalar(scale);
    shade(pot,0,.001,0,.26,.2);
    spindle(pot,0xb9553c,0,.104,0,.142,.098,.204);
    spindle(pot,0xd2704e,0,.21,0,.154,.154,.048);
    spindle(pot,0x73452e,0,.236,0,.139,.139,.01);
    for(let i=0;i<11;i++){
      const stem=group(pot,0,.23,0);stem.rotation.y=i*2.4;
      const blade=oval(stem,[0x266c58,0x54965a,0x90b95e][i%3],.084,.155+i%4*.024,0,.063,.195+i%4*.032,.032);
      blade.rotation.z=-.75+i%4*.18;
    }
  }
  return {stand,cat,pose(t,energy,active) {
    head.rotation.z=(active?.04:-.06)+Math.sin(t*5)*energy*.14;
    head.rotation.y=active?-.05:-.41;
    head.position.y=.412+energy*.017*Math.sin(t*10);
    cat.rotation.y=-.14+Math.sin(t*3.48)*energy*.08;
    tail.rotation.z=.08+.16*Math.sin(t*2.3)+.25*energy;
    eyes.forEach(o=>o.scale.y=1-.93*Math.pow(Math.max(0,Math.cos(t*2.5)),95));
  }};
}

export async function renderActors(canvas,onLoss,createLesson) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:true,alpha:true,powerPreference:'low-power'});
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.05,20);
  const sky=new T.HemisphereLight(0xfff9f1,0xcba577,1.99);
  const sun=new T.DirectionalLight(0xfff8ef,1.7);sun.position.set(-2,3,3);scene.add(sky,sun);
  const cat=workshop(scene);
  const clear=()=>{
    const mats=new Set(),geos=new Set(),tex=new Set();
    scene.traverse(o=>{
      if(o.geometry)geos.add(o.geometry);
      if(o.material)for(const m of [o.material].flat())mats.add(m);
    });
    for(const m of mats)for(const t of Object.values(m))if(t?.isTexture)tex.add(t);
    for(const obj of [...geos,...mats,...tex])obj.dispose();
    renderer.dispose();
  };
  let liv;
  try{
    liv=await T.LivActor.load(new URL('../liv/liv.vrm',import.meta.url).href,{seed:5});
    scene.add(liv.root);
  }catch(error){clear();throw error;}
  const k=1.14/liv.rig.M.headY;
  liv.root.scale.setScalar(k);
  liv.root.position.x=-.39;liv.reset({yaw:.17});liv.setExpression('smile');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lesson=createLesson?.({T,scene,liv,scale:k,reduced,stage:cat});
  let turn=0,angle=0,last=0,until=0,moment=0,frame=0,active=0,visible=false,disposed=false;
  function draw(now){
    frame=0;
    if(disposed || !visible)return;
    const dt=Math.min(.067,Math.max((now-last)/1000,0));last=now;
    angle+= (turn-angle)*(reduced?1:1-Math.exp(-dt*14));
    const y=.765;
    camera.position.set(5*Math.sin(angle),1.65,5*Math.cos(angle));
    camera.lookAt(0,y,0);
    if(!reduced)liv.update(dt);
    cat.pose(now*.001,reduced?0:Math.max(0,1-(now-moment)/1800),active);
    lesson?.frame(now);
    renderer.render(scene,camera);
    if(now<until&&!reduced)frame=requestAnimationFrame(draw);
  }
  function wake(duration){
    if(disposed)return;
    const t=performance.now();until=Math.max(until,t+duration);
    if(!frame&&visible){last=t-16;frame=requestAnimationFrame(draw);}
  }
  function size(){
    const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(w,h,false);
    const height=Math.max(1.71,2.04*h/w);
    camera.left=-height*w/h/2;camera.right=-camera.left;camera.top=height/2;camera.bottom=-height/2;
    camera.updateProjectionMatrix();wake(100);
  }
  const resize=new ResizeObserver(size);resize.observe(canvas);
  const intersection=new IntersectionObserver(([v])=>{visible=v.isIntersecting;if(visible)wake(950);});
  intersection.observe(canvas);
  canvas.addEventListener('webglcontextlost',onLoss);
  for(let j=0;j<12;j++)liv.update(1/30);
  size();visible=true;draw(performance.now());
  return {
    move(x){turn=Math.min(.95,Math.max(-.95,x));wake(500);},
    explain(cue){
      moment=performance.now();active=cue.speaker;
      lesson.show(cue,moment);wake(2800);
    },
    pose(which,mood){
      active=which;moment=performance.now();
      liv.turnTo(which?.59:.08);
      liv.lookAt(new T.Vector3(which?1.2:0,1.12/k,which?.32:3));
      liv.setExpression(mood==='again'?'think':'smile');
      if(!reduced)liv.play(mood==='ok'?'clap':mood==='again'?'think':which?'explain':'wave',{side:which?'L':'R',dur:1.85});
      wake(2800);
    },
    dispose(){
      disposed=true;cancelAnimationFrame(frame);intersection.disconnect();resize.disconnect();
      canvas.removeEventListener('webglcontextlost',onLoss);
      clear();
    }
  };
}
