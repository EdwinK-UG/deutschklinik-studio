// The site's Realtime service carries encrypted messages only. The temporary
// adult invitation is separate from the public site configuration and URL.
const utf8=new TextEncoder(),decode=new TextDecoder();
const b64=bytes=>{
  let s='';
  for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(s);
};
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function invitation(code){
  if(!/^[a-fA-F0-9]{12}\.[A-Za-z0-9_-]{43}$/.test(code))throw Error('code');
  const [room,key]=code.split('.');
  const raw=bytes(key.replaceAll('-','+').replaceAll('_','/'));
  return {room,key:await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])};
}
export async function joinRoom({invite,config,open,role,receive,closed}){
  const {room,key}=invite;
  const endpoint=new URL('/realtime/v1/websocket',config.supabaseUrl);
  endpoint.protocol=/^(?:localhost|127\.0\.0\.1)$/.test(endpoint.hostname)?'ws:':'wss:';
  endpoint.searchParams.set('apikey',config.supabaseKey);
  endpoint.searchParams.set('vsn','1.0.0');
  const topic='realtime:dk-liv-v1-'+room;
  const socket=open(endpoint.href);
  let outgoing=Promise.resolve(),incoming=Promise.resolve(),done=false,joined=false,id=0;
  const opposite=role==='tutor'?'tester':'tutor';
  function publish(event,payload,target=topic){
    if(socket.readyState===1)socket.send(JSON.stringify({event,payload,topic:target,ref:String(++id)}));
  }
  const hello=setInterval(()=>publish('heartbeat',{},'phoenix'),19000);
  const send=(session,seq,data)=>{
    outgoing=outgoing.then(async()=>{
      if(done||socket.readyState!==1)return;
      const iv=crypto.getRandomValues(new Uint8Array(12));
      const buf=utf8.encode(JSON.stringify({session,seq,data,time:Date.now()}));
      const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:utf8.encode(topic+role)},key,buf);
      publish('broadcast',{type:'broadcast',event:role,payload:{iv:b64(iv),body:b64(new Uint8Array(ct))}});
    }).catch(close);
    return outgoing;
  };
  let fail;
  function close(){
    if(done)return;
    done=true;clearInterval(hello);socket.close();
    if(joined)closed();else fail?.(Error('offline'));
  }
  const connection=await new Promise((resolve,reject)=>{
    const timer=setTimeout(close,9500);
    fail=e=>{clearTimeout(timer);reject(e)};
    socket.addEventListener('error',close);
    socket.addEventListener('close',close);
    socket.addEventListener('open',()=>publish('phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''},postgres_changes:[]}}));
    socket.addEventListener('message',e=>{
      if(done||typeof e.data!=='string'||e.data.length>95000)return;
      let m;try{m=JSON.parse(e.data)}catch{return}
      if(m.topic!==topic)return;
      if(m.event==='phx_close'||m.event==='phx_error')return close();
      if(!joined&&m.event==='phx_reply'){
        if(m.payload.status!=='ok')return close();
        clearTimeout(timer);joined=true;resolve({send,close,get bufferedAmount(){return socket.bufferedAmount}});return;
      }
      if(!joined||m.event!=='broadcast'||m.payload?.event!==opposite)return;
      incoming=incoming.then(async()=>{
        let packet;
        try{
          const {iv,body}=m.payload.payload;
          const buf=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv),additionalData:utf8.encode(topic+opposite)},key,bytes(body));
          packet=JSON.parse(decode.decode(buf));
        }catch{return}
        if(done||!Number.isSafeInteger(packet.seq)||typeof packet.session!=='string'||packet.session.length!==36)return;
        await receive(packet);
      }).catch(close);
    });
  });
  return connection;
}
