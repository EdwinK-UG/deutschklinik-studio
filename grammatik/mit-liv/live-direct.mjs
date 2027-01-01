// The direct way to Liv's voice service, without the room in between. The page uses it when the course configuration
// names a service (livUrl). It offers the same functions as live-transport.mjs. "account" is the site's own sign-in.
export async function directTransport(account,base){
  const service=new URL(base);
  let id='',door='',socket,watch;
  // confirm is 'adult' or 'parent', once, after the notice in live-call.mjs. 'none' takes it back.
  async function access(start,signal,confirm){
    const limit=AbortSignal.timeout(9000),token=await account.token().catch(()=>null);
    if(!token)throw Error('signin');
    let answer,body;
    try{
      answer=await fetch(new URL('/liv/access',service),{method:'POST',body:JSON.stringify({start,confirm}),cache:'no-store',
        headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},signal:signal?AbortSignal.any([signal,limit]):limit});
      body=await answer.json();
    }catch{throw Error('offline')}
    if(!answer.ok||body.error)throw Object.assign(Error(body.error||'offline'),{from:Number.isInteger(body.from)?body.from:18,company:typeof body.company==='string'?body.company:''});
    id=body.id;door=body.door||'';
    return body;
  }
  function hangUp(){clearInterval(watch);socket?.close();socket=null}
  return {
    access,
    comparison:{'hybrid/3':'Liv · Explain'},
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
// One of the owner's codes (LIV-XXXX-XXXX), entered in the panel. The website's Worker checks it.
export async function redeemCode(account,site,code){
  const token=await account.token().catch(()=>null);
  if(!token)throw Error('Sign in first.');
  const answer=await fetch(site+'/speak/redeem',{method:'POST',body:JSON.stringify({code}),
    headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},signal:AbortSignal.timeout(9000)}).catch(()=>null);
  if(answer?.ok)return;
  const body=await answer?.json().catch(()=>null);
  throw Error(body?.error||'That did not work. Please try again in a moment.');
}
