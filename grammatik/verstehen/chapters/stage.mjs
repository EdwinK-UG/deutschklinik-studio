import * as T from '../../ueben/renderer.mjs';
import {garden,place,trajectory} from './garden.mjs';

// Reuse meshes across changes and animation frames.
function workshop(parent){
  const cache=[],paints=new Map(),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,24,16);
  let count=0;
  function piece(shape,c,x,y,z,w,h,d){
    if(!paints.has(c))paints.set(c,new T.MeshStandardMaterial({color:c,roughness:.76}));
    let mesh=cache[count++];
    if(!mesh){
      mesh=new T.Mesh(shape,paints.get(c));parent.add(mesh);cache.push(mesh);
    }
    mesh.visible=true;mesh.material=paints.get(c);mesh.geometry=shape;
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);
    return mesh;
  }
  return {
    box:(...args)=>piece(cube,...args),ball:(...args)=>piece(sphere,...args),
    begin(){count=0;},
    end(){for(let j=count;j<cache.length;j++)cache[j].visible=false;},
    dispose(){cube.dispose();sphere.dispose();paints.forEach(p=>p.dispose());}
  };
}

function furniture({scene,liv,reduced}){
  // workshop() in figures.mjs nests the animated cat on its stool. Retain
  // that rig and its pose callback, replacing only the local support.
  const stool=scene.children.find(o=>o.isGroup&&o.position.x===.47);
  const cat=stool?.children.find(o=>o.isGroup&&o.position.y===.608);
  if(stool)stool.visible=false;
  const set=new T.Group();scene.add(set);set.scale.setScalar(.011);
  if(cat){set.add(cat);cat.scale.setScalar(80);}
  liv.root.position.x=-.78;
  liv.root.scale.multiplyScalar(.83);
  const kit=workshop(set);
  const pots=scene.children.filter(o=>o.isGroup&&o.position.z<0);
  // Leave the space behind the word rails and the portrait cutouts clear.
  for(const pot of pots){pot.position.z=-.9;pot.position.x*=1.16;}
  let state,start;
  return {
    show(s,now){
      if(s.n===36&&!cat)throw new Error('Minka rig unavailable');
      state=s;start=now;
      for(const pot of pots)pot.visible=s.n===36&&(pot.position.x<0||![2,7,8].includes(s.index));
      if(s.board){
        liv.setExpression(s.view?'smile':'think');
        if(!reduced)liv.play(s.view?'nod':'think',{dur:.9});
      }
      liv.root.position.x=s.n===36?-.78:-1.13;
      if(!s.board&&s.n!==36)liv.setExpression((s.n===131||s.n===443)&&s.index<2?'think':'smile');
      kit.begin();garden(kit,s);kit.end();
      liv.turnTo(.55);
      liv.lookAt(new T.Vector3(.9,.95,1));
    },
    frame(now){
      if(!state)return;
      const {index:i,view}=state;
      if(cat)cat.visible=state.n===36;
      if(!cat?.visible){
        kit.begin();garden(kit,state,reduced?1:Math.min(1,(now-start)/580));kit.end();return;
      }
      const t=reduced||!view?1:Math.min(1,(now-start)/940);
      cat.position.set(...(view?trajectory(i,t):place(i,false)));
      cat.scale.y=i===4?56:80;
    },
    kit
  };
}

export async function create(canvas,kind,onLoss){
  if(kind==='actors'){
    const {renderActors}=await import('../../ueben/figures.mjs');
    let lesson;
    const actors=await renderActors(canvas,onLoss,ctx=>(lesson=furniture(ctx)));
    return {
      explain(s){actors.move(0);actors.explain(s);},
      dispose(){lesson.kit.dispose();actors.dispose();}
    };
  }
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-150,150,71,-71,1,900);
  const sun=new T.DirectionalLight(0xfff8ef,1.7);
  sun.position.set(-2,3,3);scene.add(sun,new T.HemisphereLight(0xfff9f1,0xcba577,1.99));
  const kit=workshop(scene);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let cue,frame,start;
  function draw(now){
    if(!cue||!canvas.clientWidth||!canvas.clientHeight)return;
    const progress=reduced.matches?1:Math.min(1,Math.max(0,(now-start)/470));
    const width=canvas.clientWidth,height=canvas.clientHeight;
    const size=Math.max(142,300*height/width);
    camera.left=-size*width/height/2;camera.right=-camera.left;
    camera.top=size/2;camera.bottom=-size/2;
    camera.position.set(0,108,400);camera.lookAt(0,53,0);camera.updateProjectionMatrix();
    kit.begin();garden(kit,cue,progress);kit.end();
    renderer.render(scene,camera);
    if(progress<1&&cue.view)frame=requestAnimationFrame(draw);
  }
  function resize(){
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(canvas.clientWidth,canvas.clientHeight,false);
    cancelAnimationFrame(frame);draw(performance.now());
  }
  const observer=new ResizeObserver(resize);observer.observe(canvas);
  canvas.addEventListener('webglcontextlost',onLoss);
  return {
    explain(s){cue=s;start=performance.now();resize();},
    dispose(){
      cancelAnimationFrame(frame);observer.disconnect();
      canvas.removeEventListener('webglcontextlost',onLoss);
      kit.dispose();renderer.dispose();
    }
  };
}
