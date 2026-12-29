// Reusable tactile objects for the first chapters. Geometry is retained for
// the life of one lab. renderActors releases all textures and meshes on exit.
export function workshop({T,liv,scene,stage,reduced,scale}){
  const paints=new Map(),unit=new T.BoxGeometry(1,1,1),sphere=new T.SphereGeometry(1,20,16);
  function group(parent,x=0,y=0,z=0){
    const g=new T.Group();parent.add(g);g.position.set(x,y,z);return g;
  }
  function piece(parent,color,x,y,z,w,h,d,geometry=unit){
    if(!paints.has(color))paints.set(color,new T.MeshStandardMaterial({color,roughness:.74}));
    const mesh=new T.Mesh(geometry,paints.get(color));parent.add(mesh);
    mesh.position.set(x,y,z);mesh.scale.set(w,h,d);return mesh;
  }
  const oak=0xb8673e,maple=0xeeb071,green=0x197a74,navy=0x265d94,gold=0xe4a34a,white=0xfff3dd;
  liv.root.position.x=-.76;
  stage.stand.position.x=.76;stage.stand.scale.setScalar(.76);
  const desk=group(scene,0,0,.18);
  piece(desk,maple,0,.49,0,1.06,.068,.38);
  for(const side of [-1,1])piece(desk,oak,side*.4,.23,0,.069,.46,.25).rotation.z=side*.12;
  const stand=group(scene,0,0,.27);
  const tiles=[0,1,2].map(i=>{
    const g=group(stand);
    const wood=piece(g,[navy,green,0x803e88][i],0,0,0,1,.285,.155);
    const face=document.createElement('canvas');face.width=768;face.height=240;
    const ctx=face.getContext('2d'),map=new T.CanvasTexture(face);map.colorSpace=T.SRGBColorSpace;
    const panel=new T.Mesh(new T.PlaneGeometry(1,.27),new T.MeshBasicMaterial({map,transparent:true}));
    g.add(panel);panel.position.z=.079;
    return {g,set(label,width){
      ctx.clearRect(0,0,768,240);
      const unit=width/.27*240;
      ctx.save();ctx.scale(768/unit,1);ctx.font='bold 143px system-ui';
      ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fffdf2';
      ctx.fillText(label,unit/2,114,unit-34);
      ctx.restore();map.needsUpdate=true;
      wood.scale.x=panel.scale.x=width;
    }};
  });
  // Verb brackets, connectors, time markers and the movable item in a transfer.
  const bookends=group(stand),track=group(stand),parcel=group(stand),barrier=group(stand);
  for(const side of [-1,1]){
    piece(bookends,gold,side*.56,.81,0,.045,.57,.13);
    piece(bookends,gold,side*.506,1.078,0,.145,.05,.13);
  }
  piece(track,oak,0,.58,.15,1,.025,.025);
  for(const x of [-.43,0,.43])piece(track,oak,x,.58,.15,.024,.046,.024,sphere);
  piece(parcel,gold,0,0,0,.11,.11,.11,sphere);
  piece(parcel,white,0,0,0,.113,.025,.113,sphere);
  piece(barrier,0xc0442b,0,0,0,.38,.055,.08);
  piece(barrier,white,0,0,0,.062,.06,.085);
  // Plural objects can be counted independently, including at phone scale.
  const collection=group(scene,0,.531,.24);
  const counts=Array.from({length:5},()=>{
    const base=group(collection);
    const parts=['apple','book','flower','phone','window','ball'].map((id,i)=>{
      const item=group(base);
      if(i===0){
        piece(item,0xcb3d25,0,.086,0,.096,.089,.089,sphere);
        piece(item,0x398146,.027,.186,0,.023,.054,.02,sphere).rotation.z=-.89;
      }else if(i===2){
        piece(item,green,0,.1,0,.016,.2,.016);
        for(let j=0;j<6;j++)piece(item,0xcd487a,Math.sin(j*1.046)*.05,.23+Math.cos(j*1.046)*.05,0,.041,.041,.03,sphere);
        piece(item,gold,0,.23,.038,.035,.035,.019,sphere);
      }else if(i===5){
        piece(item,navy,0,.09,0,.09,.09,.09,sphere);
        piece(item,white,0,.09,0,.093,.025,.093,sphere).rotation.z=.6;
      }else{
        const frame=[0,0xb13835,0,0x1e2732,oak][i];
        piece(item,frame,0,.124,0,.162,.243,.054);
        piece(item,i===1?white:0x7bc9dd,0,.127,.027,.128,i===1?.06:.2,.008);
        if(i===4)for(const [w,h] of [[.012,.21],[.14,.014]])piece(item,frame,0,.127,.038,w,h,.008);
      }
      return item;
    });
    return {base,parts};
  });
  // Minka is physically re-parented for spatial prepositions. Her feet, the
  // table surface, box rim and chair seats use the same world coordinates.
  const room=group(scene),table=group(room),box=group(room),chairs=group(room),windowFrame=group(room);
  piece(table,maple,0,.582,0,.9,.08,.52);
  for(const x of [-.37,.37])for(const z of [-.18,.18])piece(table,oak,x,.277,z,.55*.1,.55,.055);
  piece(box,0xd58745,0,.16,.19,.62,.32,.048);
  for(const x of [-.3,.3])piece(box,oak,x,.158,0,.05,.32,.4);
  for(const x of [-.491,.491]){
    piece(chairs,green,x,.414,.01,.33,.066,.32);
    piece(chairs,oak,x,.66,-.13,.33,.47,.06);
    for(const side of [-1,1])piece(chairs,oak,x+side*.128,.194,0,.036,.4,.15);
  }
  piece(windowFrame,0x86d5ea,.05,.76,-.26,.78,.97,.045);
  for(const i of [-1,0,1]){
    piece(windowFrame,oak,.05+i*.394,.76,-.23,.036,1,.053);
    piece(windowFrame,maple,.05,.76+i*.48,-.23,.82,.04,.08);
  }
  let start,kind,data=[],old,goal,mark=0,from=0;
  function show(cue,now){
    const {art,parts,indices=[],view,n}=cue;
    start=now;kind=cue.kind;
    const place=kind==='place',count=kind==='count';
    desk.visible=stand.visible=!place;
    collection.visible=count;room.visible=place;
    bookends.visible=kind==='bracket';
    track.visible=['time','transfer','position','roles','bridge','date'].includes(kind);
    parcel.visible=track.visible;
    barrier.visible=kind==='gate';
    if(place){
      stage.stand.visible=false;
      if(stage.cat.parent!==room){room.add(stage.cat);stage.cat.scale.setScalar(.729);}
      liv.root.position.x=-.824;
      const p=art.place;
      table.visible=['auf','unter','neben','über'].includes(p);
      table.position.x=p==='neben'?-.15:0;
      box.visible=['in','vor','hinter'].includes(p);
      chairs.visible=p==='zwischen';windowFrame.visible=p==='an';
      const target={auf:[0,.631,0],unter:[0,0,0],neben:[.54,0,0],über:[0,.95,0],in:[0,.056,0],
        hinter:[.134,0,-.37],vor:[.073,0,.45],zwischen:[0,0,0],an:[.36,.052,.09]}[p];
      old=stage.cat.position.clone();goal=new T.Vector3(...target);
    }
    if(count){
      const total=art.count;
      counts.forEach(({base,parts},i)=>{
        base.visible=i<total;base.position.x=(i-(total-1)*.5)*.207;
        parts.forEach((obj,k)=>obj.visible=k===indices[0]);
      });
    }
    from=mark;
    mark=n===12?0:kind==='time'?(view===0||indices[1]===1?-.43:.43):
      kind==='bridge'?0:kind==='roles'&&indices[1]===1?-.39:.39;
    const stack=parts.length===2&&(parts.join('').length>10||parts.some(x=>x.length>6));
    const join=['ending','join'].includes(kind);
    const span=parts.length===3?1.21:1.03;
    const widths=parts.map((x,i)=>stack?1.02:parts.length===1?.89:parts.length===3?[.4,.32,.4][i]:
      Math.min(.68,Math.max(.35,span*(x.length+2)/(parts.join('').length+4))));
    let left=-(widths.reduce((a,b)=>a+b,0)+(parts.length-1)*(join?.006:.032))/2;
    data=tiles.map(({g,set},i)=>{
      g.visible=!place&&i<parts.length;
      if(!g.visible)return null;
      const w=widths[i];set(parts[i],w);
      const x=stack?0:left+w*.5;
      const y=stack?1.065-i*.327:count?1.099:track.visible||barrier.visible?.9:.682;
      left+=w+(join?.006:.032);
      return {x,y,join};
    });
    liv.turnTo(.64);
    liv.lookAt(new T.Vector3(1,.92/scale,.58));
    if(!reduced)liv.play(kind==='count'?'nod':'explain',{side:'L',dur:1.15});
    barrier.rotation.z=(art?.no||indices[2])?.04:1.28;
  }
  function frame(now){
    if(!data.length)return;
    const phase=reduced?1:Math.min(1,(now-start)/620);
    const t=phase*phase*(3-2*phase);
    if(room.visible){
      stage.cat.position.copy(old).lerp(goal,t);
      stage.cat.position.y+=Math.sin(phase*Math.PI)*.26;
      return;
    }
    data.forEach((pos,i)=>{
      if(!pos)return;
      const g=tiles[i].g;
      const fixed=kind==='position'&&i===1;
      const offset=fixed?0:1-t;
      g.position.set(pos.x+(pos.join||kind==='bracket'?pos.x*.7*offset:0),pos.y+offset*.15,0);
      g.rotation.x=-.13-offset*(['switch','reply','replace','choice'].includes(kind)?1.5:.39);
      if(kind==='roles')g.position.x=pos.x*(2*t-1);
    });
    counts.forEach(({base},i)=>{base.position.y=(1-Math.min(1,t*1.6/(1+i*.15)))*.25;});
    parcel.position.set(from+(mark-from)*t,.59+.37*Math.sin(t*Math.PI),.185);
    barrier.position.set(.02,.586,.17);
  }
  return {show,frame};
}
