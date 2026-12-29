// Each participant has one station. The moving marker connects an utterance,
// object or relative pronoun to its source. Names always stay at the station.
const roles={
  62:[
    ['kato','Kato','cake','Kuchen'],
    ['lena','Lena','bicycle','Rad'],
    ['mia','Mia','flowers','Blumen']
  ],
  75:[['kato','der Koch'],['lena','die Frau'],['baby','das Kind']],
  148:[['lena','Lena'],['kato','Kato'],['ito','die Gäste']],
  149:[['mia','Mia'],['kato','Kato'],['kids','die Kinder']],
  157:[['lena','Lena'],['lena','Lena','mia','Mia'],['kato','Kato','mia','Mia']],
  159:[['kato','der Mann'],['opa','der Mann'],['berger','der Mann'],['kids','die Kinder']],
  160:[['kato','Kato','bicycle','Rad'],['lena','Lena','bag','Tasche'],['kids','die Kinder','ito','Eltern']],
  461:[['lena','Lena','kato','Kato'],null,['kato','Kato']],
  468:[['mia','Mia','kato','Kato'],['mia','Mia','kato','Kato'],['kato','Kato','kids','die Kinder']]
};
export function stations(s){
  const row=roles[s.n]?.[s.index];
  if(!row)return null;
  const [a,first,b,second]=row;
  const report=[148,149,461].includes(s.n);
  const shift=s.n===62||s.n===157&&s.index||s.n===468&&s.index;
  const selected=s.view?(report?-1:shift?1:0):0;
  const x=b?0:88;
  return {selected,x,report,artists:b?[[a,x,78],[b,98,77]]:[[a,x,100]],
    labels:b?['Liv',first,second]:['Liv',first]};
}

export function connectPeople({box,ball},s,t,cast){
  const {x,selected,report}=cast;
  const end=selected<0?-102:selected===0?x:98;
  const shade=s.view?0x166259:0xba6726;

  for(const [,px] of cast.artists){
    box(0x8d5435,px,1,0,64,8,26);
    box(0xf2c080,px,6,0,68,5,28);
  }
  if(s.n===468||s.n===157||s.n===62||s.n===160){
    // Agency or possession. The lower marker follows the grammar while
    // both stations remain occupied, including in the passive.
    const dest=x+(end-x)*t;
    ball(shade,dest,9,20,32,6,16);
    for(let j=0;j<5;j++)ball(shade,32+8*j,87+10*Math.sin(j*Math.PI/4),0,3,3,3);
  }else{
    const dest=report?-64:x-24;
    const from=report?x-24:-64;
    for(let j=1;j<8;j++){
      const f=j/8;
      ball(shade,from+(dest-from)*f,86+28*Math.sin(Math.PI*f),0,3,3,3);
    }
    const f=s.view?t:0;
    const marker=from+(dest-from)*f;
    ball(shade,marker,100+30*Math.sin(f*Math.PI),4,9,9,9);
    ball(0xffeeac,marker,100+30*Math.sin(f*Math.PI),12,5,5,3);
  }
  return cast.labels;
}
