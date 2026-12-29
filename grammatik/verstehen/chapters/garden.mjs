import {stations,connectPeople} from './people.mjs';
import {path} from './paths.mjs';
import {rails} from './diagrams.mjs';
// Coordinates are in garden units, measured up from the ground. Both
// renderers use the same staging so a lost context preserves the lesson.
export function place(index,to){
  return [[28,49,0],[28,4,0],[28,0,0],[28,0,0],[28,0,0],
    [12,0,44],[65,0,-48],[88,0,0],to?[95,0,12]:[28,76,0]][index];
}

// Use one path for the animated rig, reduced-motion trail and fallback.
// Approach the chairs and the table from the front, and the box from
// behind. The last example crosses the table and lands on the far side.
export function trajectory(i,t){
  const [x,y,z]=place(i,true);
  if(i===8)return [-38+133*t,4*t*(1-t)*80,12];
  if(i===6)return [-37+102*t,0,z];
  if(i===7)return [39+49*t,0,48*(1-t)];
  if(i===2||i===4)return [x-56*Math.max(0,1-t*1.6),0,46*(1-t*t*t)];
  const leap=i===0||i===1?4*t*(1-t)*44:0;
  return [x-69*(1-t),y*t+leap,z*t+(1-t)*42];
}

export function garden({box,ball},s,t=1){
  const {n,index:i,view}=s,to=view!==0;
  const wood=0xb2643f,honey=0xf4ad57,ink=0x373046,sea=0x197979,
    red=0xde5245,white=0xfff6d9,blue=0x356bb1,leaf=0x548249;
  const people=stations(s);
  if(people)return connectPeople({box,ball},s,t,people);
  if(s.mode==='route'||n===67||n===109)return path({box,ball},s,t);
  if(s.board){
    rails({box,ball},s.board,t);
    return ['Liv',s.board.heading];
  }
  function paper(x,y=40){
    box(white,x,y,0,46,65,6);
    for(let k=0;k<4;k++)box(k?sea:red,x,y+19-10*k,4,k?31:19,3,2);
  }
  function train(x){
    box(red,x,38,0,76,48,27);
    box(white,x,44,15,68,24,3);
    for(const dx of [-24,0,24])box(blue,x+dx,44,18,18,19,2);
    for(const dx of [-23,23])ball(ink,x+dx,11,8,11,11,8);
    box(ink,x,65,0,79,6,29);
  }
  if(n===36){
    const x=28;
    if(to){
      const count=i===8?15:8;
      for(let step=0;step<count-1;step++){
        const [x,y,z]=trajectory(i,step/count);
        ball(sea,x,6+y,z,2.3,2.3,2.3);
      }
    }
    if([0,4,7,8].includes(i)){
      for(const dx of [-30,30])for(const dz of [-15,15])box(wood,x+dx,21,dz,6,42,6);
      box(honey,x,45,0,82,8,43);
      if(i===8&&!to)box(wood,x,73,0,69,6,30);
    }else if(i===2){
      for(const a of [-25,81]){
        box(wood,a,45,-14,37,34,5);box(honey,a,25,0,40,6,33);
        for(const dx of [-14,14])box(wood,a+dx,12,9,5,24,6);
      }
    }else if(i===3){
      box(0x9dd5ec,x,55,-22,82,83,4);
      for(const a of [-1,0,1]){
        box(wood,x+41*a,55,-17,5,87,5);
        box(wood,x,55+41*a,-17,87,5,5);
      }
    }else{
      box(wood,x,18,-21,78,36,4);
      for(const a of [-1,1])box(honey,x+37*a,18,0,5,36,44);
      box(honey,x,15,22,78,30,5);
      box(wood,x,29,23,80,5,5);
    }
    return ['Liv','Minka · '+['Tisch','Karton','Stühle','Fenster','Tisch','Karton','Karton','Tisch',to?'Tisch':'Regal · Tisch'][i]];
  }
  if(n===76){
    // Liv and the antecedent keep their places. The pronoun travels to
    // the referent as the two sentences join.
    ball(honey,88,2,0,35,3,29);
    for(let a=-3;a<=3;a++)ball(to?sea:wood,a*15,44+18*(1-a*a/9),0,4,4,4);
    ball(red,to?-44+88*t:-44,44+18*Math.sin(t*Math.PI),4,8,8,8);
    return ['Liv · ich',to?['den','dem','mit der'][i]:['ihn','ihm','mit ihr'][i],['der Mann','das Kind','Lena'][i]];
  }
  if(n===131||n===443){
    for(let a=0;a<3;a++) {
      const h=24+20*a;
      box(a<=i?[honey,0x7aa44e,sea][i]:0xe3d8c0,-42+22*a,h/2,0,16,h,14);
      if(a===i)ball(to?red:ink,-42+22*a,h+11,0,7,7,7);
    }
    if(n===131)train(98);else paper(104);
    return ['Liv',s.label,n===131?'Lena · Zug':'Lena · Bericht'];
  }
  if(n===482){
    if(!i)paper(99);
    if(i===1){
      train(96);
      // The train arrives late. The missed bus is already farther away.
      box(sea,102,97,-10,52,23,18);
      for(const dx of [-16,0,16])box(white,102+dx,100,1,12,9,3);
      for(const dx of [-17,17])ball(ink,102+dx,85,1,6,6,4);
    }
    if(i===2){paper(95);box(red,95,41,10,66,8,5);}
    if(i===3){
      for(const a of [70,123])box(wood,a,17,0,12,34,20);
      box(honey,97,38,0,86,11,25);
    }
    // The moving verb beads gather into a single bound volume.
    for(let a=-1;a<=1;a++) {
      const x=a*(to?30*(1-t):30),y=to?40+a*13*t:40;
      box([blue,honey,sea][a+1],x,y,0,to?22+29*t:22,to?12:25,18);
      box(white,x,y,10,to?18+24*t:15,6,3);
    }
    return [['Team','wir','wir','man'][i],to?'Nomen':'Verb',['Antrag','Zug · Bus','Antwort fehlt','Brücke'][i]];
  }
  if(n===419){
    if(i===0)paper(95);
    if(i===2){
      ball(honey,73,49,0,18,18,6);ball(wood,73,49,6,8,8,3);
      box(honey,107,49,0,56,9,7);
      for(const x of [119,132])box(honey,x,40,0,8,16,7);
    }
    if(i===1){
      // No accusative object can move into this vacant position.
      for(let j=0;j<12;j++){
        const a=Math.PI*j/6;
        ball(wood,97+28*Math.cos(a),40+28*Math.sin(a),0,2.7,2.7,2.7);
      }
    }
    const x=to&&i<2?-96+t*(i===0?191:96):-96;
    ball(to&&i===2?red:honey,x,2,0,42,3,23);
    if(to&&i===2) {
      box(red,0,42,0,12,60,10);box(white,0,42,6,12,9,2);
    }else for(let a=-2;a<=2;a++)ball(to?sea:wood,a*17,42,0,4,4,4);
    return [['Mia','die Leute','Kato'][i],to?['Passiv','unpersönlich','gesperrt'][i]:['prüft','tanzen','besitzt'][i],['Entwurf','kein Objekt','Schlüssel'][i]];
  }
  if(s.mode==='compare'){
    const sizes={
      42:[[1,.68],[.87,.87],[.68,1]],
      43:[[1,.71,.58],[.66,1,.73],[.91,.8,.55]],
      146:[[.78,.78,.78],[1,.8,.65],[.95,.8,.55]]
    }[n][i];
    const name=['Apfel','Ball','Buch'][i];
    return sizes.map((v,j)=>{
      const x=(j-(sizes.length-1)/2)*(sizes.length===2?144:94),r=35*v;
      ball(wood,x,1,0,r,2,r*.58);
      if(i===0){
        for(const d of [-1,1])ball(red,x+d*r*.29,r,0,r*.78,r,r*.91);
        box(wood,x,r*2,0,4,r*.52,4);
        ball(leaf,x+r*.3,r*2.15,0,r*.33,r*.13,5);
      }else if(i===1){
        ball(blue,x,r,0,r,r,r);
        ball(white,x,r,0,r*1.02,r*.23,r*1.02);
      }else{
        box(sea,x,r,0,r*1.55,r*2,14);
        box(white,x,r,8,r*1.31,r*1.8,4);
        box(blue,x,r,12,r*1.55,r*2,4);
        box(honey,x,r*1.5,15,r,r*.3,2);
      }
      const marked=n===42||n===146&&(i===0||i===1&&j===0)||n===43&&j===i||n===146&&i===2&&j===2;
      if(to&&marked){
        const height=r*(i===0?2.4:2)+11;
        ball(honey,x,height+12*(1-t),0,6,6,6);
        box(wood,x,height-4+12*(1-t),0,3,7,2);
      }
      return name+' '+String.fromCharCode(65+j);
    });
  }
  return [];
}

// Only use portraits supplied by the course for roles without a shipped rig.
export function portraits(s){
  const i=s.index;
  const people=stations(s);
  if(people)return people.artists;
  switch(s.n){
    case 38:return [['lena',s.view?69:-30,57,30]];
    case 39:return [['kato',s.view?-30:84,55,32]];
    case 37:return [['lena',-30,58,25],...(i===3?[['opa',84,96]]:[])];
    case 67:return [...(s.view?[['lena',-30,70,22]]:[]),...(i===2?[['baby',84,52,44]]:[])];
    case 165:return i<2?[[i?'kato':'lena',92,62,20]]:[];

    case 76:return [[['kato','mia','lena'][i],88,i===1?69:98]];
    case 131:return [['lena',96,50,29]];
    case 443:return [['lena',65,74]];
    case 482:return i===3?[]:[['kato',-63,85]];
    case 419:return i===1?[['mia',-114,86],['kato',-75,97]]:[[i?'kato':'mia',-95,96]];
    default:return [];
  }
}
export const usesLiv=n=>![42,43,146,419].includes(n);
export function illustrate(host,cast,s){
  const svg=[], color=c=>'#'+c.toString(16).padStart(6,'0');
  const names=garden({
    box(c,x,y,z,w,h){
      svg.push([z,`<rect x="${x-w/2}" y="${100-y-h/2+z*.12}" width="${w}" height="${h}" fill="${color(c)}" rx="2"/>`]);
    },
    ball(c,x,y,z,w,h){
      svg.push([z,`<ellipse cx="${x}" cy="${100-y+z*.12}" rx="${w}" ry="${h}" fill="${color(c)}"/>`]);
    }
  },s);
  if(s.n===36){
    const [x,y,z]=place(s.index,s.view);
    const size=s.index===4?39:50;
    svg.push([z,`<image href="${new URL('../../../assets/grammar/a1/tabby.webp',import.meta.url)}" x="${x-size/2}" y="${100-size-y+z*.14}" width="${size}" height="${size}"/>`]);
  }
  const frame=body=>`<svg viewBox="-150 ${s.board?'-48 300 174':'-32 300 143'}">${body}</svg>`;
  const artwork=id=>new URL('../../../assets/grammar/'+(['cake','bicycle','flowers'].includes(id)?'':'roles/')+id+'.webp',import.meta.url);
  const portrait=([id,x,h,y=0])=>`<image href="${artwork(id)}" x="${x-h*.42}" y="${100-y-h}" width="${h*.84}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`;
  cast.innerHTML=names.length?frame(portraits(s).map(portrait).join('')):'';
  if(usesLiv(s.n))svg.push([0,`<image href="${new URL("../../../tools/liv/rive/front/check/front_assembled.png",import.meta.url)}" x="-129" y="4" width="64" height="96" style="clip-path:inset(0 round 28px)"/>`]);
  host.innerHTML=names.length?frame(svg.sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('')):'';
  return names;
}
