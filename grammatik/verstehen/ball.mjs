// The grammatical subject is the player with the ball. The speaker can change
// independently. Keep the prop in the same 3D world as the three characters.
import {puppy} from './luna.mjs';
export function playground({T,scene,liv,scale,reduced,stage}){
  liv.root.position.x=-.665;
  stage.stand.position.x=0;
  stage.stand.scale.setScalar(.86);
  const luna=puppy(T,scene);
  let playing=2;
  const radius=.119, ball=new T.Group();
  const paint=color=>new T.MeshStandardMaterial({color,roughness:.65});
  const ivory=paint(0xfff2cb),sea=paint(0x1676a2),red=paint(0xe4512f);
  for(const [i,material] of [red,ivory,sea,ivory,red,ivory,sea,ivory].entries()){
    const panel=new T.SphereGeometry(radius,10,28,i*Math.PI/4,Math.PI/4);
    ball.add(new T.Mesh(panel,material));
  }
  for(const side of [-1,1]){
    const cap=new T.Mesh(new T.SphereGeometry(.03,18,14),sea);
    cap.scale.y=.22;cap.position.y=side*(radius-.002);ball.add(cap);
  }
  scene.add(ball);
  const shadow=new T.Mesh(new T.CircleGeometry(radius,32),new T.MeshBasicMaterial({
    color:0x603516,transparent:true,opacity:.24,depthWrite:false
  }));
  shadow.rotation.x=-Math.PI/2;
  scene.add(shadow);
  const anchors=[[-.51,radius,.265],[-.125,.52+radius,.21],[.51,radius,.32],[-.34,radius,.26]];
  let start=0,path=[],lastX=anchors[0][0],spin=.66;
  ball.position.set(...anchors[0]);
  function show({speaker,player,form},now){
    const current=ball.position.toArray();
    start=now;
    // Short parabolic passes. A shared sentence sends the ball to both
    // characters, ending midway between them.
    playing=player;
    path=player===3?[current,anchors[current[0]<0?1:0],anchors[current[0]<0?0:1],anchors[3]]:
      [current,anchors[player]];
    if(reduced)path=[anchors[player],anchors[player]];
    const facingCat=player===1||player===2||form==='wir';
    liv.turnTo(facingCat?.77:.07);
    liv.lookAt(new T.Vector3(facingCat?1.5:0,1.07/scale,facingCat?.24:3));
    if(!reduced){
      const gesture=form==='wir'?'clap':speaker===1?'nod':form==='ich'?'wave':'explain';
      liv.play(gesture,{side:form==='ich'?'R':'L',dur:1.75});
    }
  }
  function frame(now){
    if(!path.length)return;
    luna(reduced?0:now,playing===2);
    const phase=Math.max(0,(now-start)/680);
    const step=Math.min(path.length-2,Math.floor(phase));
    const t=reduced?1:Math.min(1,phase-step);
    const a=path[step],b=path[step+1];
    const blend=i=>a[i]+(b[i]-a[i])*t;
    const height=Math.abs(a[0]-b[0])>.12?.49:.11;
    const x=blend(0),y=blend(1)+4*height*t*(1-t);
    spin-=(x-lastX)/radius;lastX=x;
    ball.position.set(x,y,blend(2));ball.rotation.set(.44,spin*.48,spin);
    const onStool=Math.abs(x)<.22 && y>.51;
    shadow.position.set(x,onStool?.526:.004,ball.position.z);
    shadow.material.opacity=.23*Math.max(0,1-(y-radius-shadow.position.y)*1.6);
  }
  return {frame,show};
}
