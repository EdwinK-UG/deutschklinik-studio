// Miniature maps. The blue-green path traces the subject or the object
// being placed. For Wo? the marker stays within the indicated area.
const maps={
  37:[['Lena','Hamburg','town'],['Lena','Meer','shore'],['Lena','Markt','market'],['Lena','Opa','opa'],['Lena','Kino','cinema']],
  38:[['Lena','Bibliothek','books'],['Lena','Meer','shore'],['Lena','Markt','market'],['Lena','Ärztin','doctor']],
  39:[['Kato','Büro','office'],['Kato','Arzt','doctor'],['Kato','Bern','town'],['Kato','Messe','market']],
  53:[['wir','oben','stairs'],['ich','Post','post'],['ich','draußen','park']],
  67:[['Buch','Tisch','table'],['Vase','Fenster','window'],['Baby','Stuhl','chair']],
  109:[['wir','Park','park'],['Mia','Brücke','bridge'],['Kato','Ufer','shore']],
  110:[['wir','Bonn','town','Köln'],['ich','Ärztin','doctor'],['ich','Bibliothek','books'],['wir','Meer','shore']],
  111:[['Mühle','Fluss','river'],['Rathaus','Stadtgrenzen','town'],['Hütte','See','lake'],['wir','Kanal','canal']],
  165:[['du','Lena','room'],['du','Kato','park'],['wir','Büro','stairs']]
};
export function path(kit,s,t){
  const {n,index:i,view}=s;
  const to=view!==0;
  const [who,place,type,destination]=maps[n][i];
  const {box,ball}=kit;
  const blue=0x328fc0,green=0x6da357,wood=0xad6031,teal=0x12605a,white=0xfff6d6,red=0xce4531,gold=0xf2b445;
  const left=-32,right=84;
  const leave=n===39||n===110&&!to;
  const fixed=n===38||[53,67,109,165].includes(n)&&!to;
  const target=leave?left:right;
  const start=leave?right:left;
  const moving=!fixed&&(to||n===110)&&n!==111;
  const stair=type==='stairs';
  const markY=stair?78:type==='bridge'?49:type==='table'||type==='chair'?42:12;
  function building(x,y,width){
    box(white,x,y+24,-13,width,48,26);
    box(red,x,y+50,-13,width+6,8,30);
    box(wood,x,y+12,2,13,24,3);
    for(const a of [-1,1])box(blue,x+a*width*.28,y+33,2,10,14,3);
  }
  function tree(x){
    box(wood,x,25,-20,6,45,7);
    ball(green,x,61,-20,20,29,17);
  }
  box(0xc3cc80,right,3,0,103,6,70);
  switch(type){
    case 'bridge':
      box(blue,right,5,0,106,8,68);
      for(const a of [-1,1])box(wood,right+a*37,23,0,10,38,36);
      box(gold,right,42,0,110,8,45);
      break;
    case 'table':case 'chair':
      for(const a of [-1,1])box(wood,right+a*24,20,0,6,40,7);
      box(gold,right,40,0,65,6,36);
      if(type==='chair')box(wood,right,64,-16,62,44,5);
      break;
    case 'window':case 'room':
      box(blue,right,51,-20,80,80,5);
      for(const a of [-1,0,1]){
        box(wood,right+40*a,51,-16,5,84,5);
        box(wood,right,51+40*a,-15,82,5,5);
      }
      break;
    case 'stairs':
      for(let j=0;j<6;j++)box(wood,15+j*20,6+j*6,0,20,12+j*12,33);
      break;
    case 'shore':
      box(gold,58,5,0,55,6,70);box(blue,111,6,0,53,8,72);
      for(let a=0;a<3;a++)ball(white,102+8*a,11,16-17*a,13,1,4);
      tree(45);
      break;
    case 'park':tree(48);tree(118);break;
    case 'market':
      for(const a of [-1,1])box(wood,right+38*a,33,-12,5,66,5);
      for(let j=-3;j<=3;j++)box(j%2?white:red,right+12*j,66,-4,12,9,32);
      box(wood,right,18,0,80,25,15);
      for(let j=-3;j<=3;j++)ball(j%2?green:red,right+10*j,34,5,6,6,6);
      break;
    case 'river':case 'canal':case 'lake':
      box(blue,48,7,10,170,14,42);
      if(type!=='canal')building(94,type==='lake'?42:18,54);
      if(type==='lake')box(green,94,29,-13,66,27,36);
      if(type==='river'){
        box(wood,94,64,7,6,45,5);box(wood,94,64,7,46,6,5);
      }
      break;
    case 'town':
      if(n===111){
        for(const a of [-1,1])box(wood,right+48*a,20,0,5,34,61);
        building(right,7,54);
      }else{
        building(63,6,38);building(107,15,38);
      }
      break;
    case 'opa':break;
    default:
      building(right,6,84);
      if(type==='doctor'){
        box(white,right,62,4,34,36,6);
        for(const a of [-1,1])box(red,right,62,9,17+a*9,17-a*9,4);
      }
      if(type==='books')for(let a=-2;a<=2;a++)box(a%2?teal:gold,right+a*8,73,4,7,32,10);
      if(type==='cinema')box(teal,right,42,7,64,22,6);
      if(type==='post')box(gold,right,46,7,64,16,6);
  }
  function position(u){
    const rise=stair||type==='bridge'||n===67;
    return [start+u*(target-start),rise?markY*u+14*(1-u)+14*Math.sin(u*Math.PI):markY];
  }
  if(n===111){
    if(to){
      if(i===3)for(let j=0;j<10;j++)ball(teal,-27+j*16,21,33,4,4,4);
      else ball(gold,94,i===2?109:88,3,7,7,7);
    }
    return ['Liv',who,place];
  }
  if(moving)for(let j=0;j<8;j++){
    const [x,y]=position(j/8);
    ball(teal,x,y,32,3,3,3);
  }
  const shown=moving||fixed&&n!==38||n===39||n===38&&to;
  const [x,y]=position(moving?t:leave?0:1);
  if(n===67){
    if(!i){box(teal,x,y+7,12,37,10,20);box(white,x,y+7,23,33,5,3);}
    if(i===1){ball(blue,x,y+13,11,13,16,12);box(blue,x,y+31,11,10,16,11);}
  }
  if(shown&&(n!==67||i===2)){
    ball(white,x,y+5,30,12,12,12);ball(red,x,y+5,39,8,8,6);
  }
  return [n===67&&to?'Liv · Lena':'Liv',who+(moving?(leave?' ←':' →'):''),to&&destination||place];
}
