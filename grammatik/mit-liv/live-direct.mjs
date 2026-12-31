// The direct way to Liv's voice service, without the room in between. The page uses it when the course configuration
// names a service (livUrl). It offers the same functions as live-transport.mjs.
export async function directTransport(code,base){
  if(!/^[a-fA-F0-9]{12}\.[A-Za-z0-9_-]{43}$/.test(code))throw Error('code');
  const id=code.split('.')[0].toLowerCase(),service=new URL(base);
  let door='',socket,watch;
  async function access(start,signal){
    const limit=AbortSignal.timeout(9000);
    let answer,body;
    try{
      answer=await fetch(new URL('/liv/access',service),{method:'POST',body:JSON.stringify({start}),cache:'no-store',
        headers:{Authorization:'Liv '+code,'Content-Type':'application/json'},signal:signal?AbortSignal.any([signal,limit]):limit});
      body=await answer.json();
    }catch{throw Error('offline')}
    if(!answer.ok||body.error)throw Error(body.error||'offline');
    door=body.door||'';
    return body;
  }
  function hangUp(){clearInterval(watch);socket?.close();socket=null}
  return {
    access,
    comparison:{'hybrid/3':'Liv · Explain','chat/3':'Liv · Quick chat','practice/1':'Liv · Practise with Minka'},
    connect(choice){
      hangUp();
      const address=new URL('/liv/live/'+choice,service);
      address.protocol=address.protocol==='http:'?'ws:':'wss:';
      address.searchParams.set('who',id);address.searchParams.set('door',door);door='';
      const line=socket=new WebSocket(address);
      // A tablet that loses its Wi-Fi hears nothing about it. Without an answer for 16 seconds the call is over.
      let heard=Date.now();
      line.addEventListener('message',()=>{heard=Date.now()});
      line.addEventListener('close',()=>{if(socket===line)clearInterval(watch)});
      watch=setInterval(()=>{
        if(line.readyState!==1)return;
        if(Date.now()-heard>16000){line.close();line.onclose?.();return}
        line.send('{"type":"ping"}');
      },5500);
      return line;
    },
    async close(){hangUp()}
  };
}
