// Luna sits to the right of the two speakers. A contrasting blue collar and
// long ears distinguish the third participant from Minka even at 320px.
export function puppy(T,scene){
  const dog=new T.Group(),head=new T.Group(),tail=new T.Group();
  scene.add(dog);dog.add(head,tail);
  const ochre=0xb9652d,gold=0xe79945,white=0xffedc9,black=0x282126,ear=0x76351c;
  const geometry=new T.SphereGeometry(1,24,18),paints=new Map();
  function part(parent,color,x,y,z,w,h,d,angle=0) {
    if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({color,roughness:.86}));
    const mesh=new T.Mesh(geometry,paints.get(color));
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);mesh.rotation.z=angle;parent.add(mesh);
  }
  dog.position.set(.67,.015,0);dog.rotation.y=-.36;
  part(dog,0xb48760,0,0,.04,.31,.009,.234);
  part(dog,gold,0,.315,-.015,.195,.314,.196);
  part(dog,white,0,.33,.073,.144,.241,.152);
  part(dog,0x216d93,0,.555,0,.205,.067,.207);
  part(dog,0xfac342,0,.502,.215,.044,.045,.018);
  head.position.set(0,.775,.01);
  part(head,gold,0,0,0,.241,.242,.214);
  part(head,white,0,.022,.187,.049,.166,.035);
  part(head,white,0,-.082,.189,.141,.109,.107);
  part(head,black,0,-.043,.293,.052,.035,.031);
  part(head,ear,0,-.135,.275,.048,.028,.012);
  part(head,0xe87464,0,-.16,.276,.029,.038,.014);
  for(const s of [-1,1]){
    part(dog,ochre,.162*s,.154,-.021,.106,.148,.15,s*.38);
    part(dog,gold,.107*s,.186,.152,.064,.174,.062,s*.08);
    part(dog,white,.121*s,.054,.202,.078,.055,.106);
    part(head,ear,.219*s,-.018,-.002,.088,.2,.118,s*.18);
    part(head,ochre,.099*s,.091,.166,.058,.021,.034,s*-.22);
    part(head,black,.102*s,.026,.199,.031,.04,.021);
    part(head,0xffffff,.102*s-.008,.041,.218,.009,.01,.005);
  }
  tail.position.set(.127,.161,-.123);
  part(tail,gold,.088,.092,0,.057,.165,.062,-.68);
  part(tail,white,.173,.208,0,.054,.072,.059,-.53);
  return (now,active)=>{
    head.rotation.z=active?.14:-.055;
    head.rotation.y=active?.3:-.16;
    tail.rotation.z=Math.sin(now*.012)*(active?.57:.11);
  };
}
