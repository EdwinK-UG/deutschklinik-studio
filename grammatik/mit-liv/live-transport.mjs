import {invitation,joinRoom} from './live-channel.mjs?v=2';

export async function liveTransport(code,config){
  const invite=await invitation(code);
  const session=crypto.randomUUID();
  let client,request,seq=0,last=0,ping,service,seen=Date.now();
  function lost(){
    clearInterval(ping);
    if(request)request.reject(Error('offline'));
    if(client){client.readyState=3;client.onclose?.();client=null}
    service?.onDisconnect?.();
  }
  const channel=await joinRoom({invite,config,role:'tester',open:url=>new WebSocket(url),closed:lost,
    receive(packet){
      if(packet.session!==session||packet.seq<=last)return;
      const {data}=packet;
      seen=Date.now();last=packet.seq;
      if(data.type==='balance'){
        if(request?.ref===data.ref){
          if(data.error)request.reject(Error(data.error));else request.resolve(data);
        }
      }else if(data.type!=='pong'&&client?.readyState===1&&data.call===client.id)
        client.onmessage?.({data:JSON.stringify(data.message)});
    }});
  const send=data=>channel.send(session,++seq,data);
  const access=(start,signal)=>new Promise((resolve,reject)=>{
    const ref=crypto.randomUUID();
    const abort=()=>finish(reject,Error('offline'));
    function finish(callback,data){
      clearTimeout(timeout);signal?.removeEventListener('abort',abort);
      if(request?.ref===ref)request=null;
      callback(data);
    }
    const timeout=setTimeout(abort,7000);
    request={ref,resolve:v=>finish(resolve,v),reject:e=>finish(reject,e)};
    if(signal?.aborted)return abort();
    signal?.addEventListener('abort',abort,{once:true});
    send({type:'access',ref,start});
  });
  ping=setInterval(()=>{
    if(Date.now()-seen>16000){channel.close();return}
    send({type:'ping'});
  },5500);
  return service={
    access,
    comparison:{'hybrid/3':'Liv · Explain','chat/3':'Liv · Quick chat','practice/1':'Liv · Practise with Minka','quick/3':'Original Marin · Hints','repeat/1':'Original Marin · Minka'},
    connect(choice){
      const id=crypto.randomUUID();
      const connection={
        id,readyState:0,get bufferedAmount(){return channel.bufferedAmount},
        send(raw){if(this.readyState===1)send({call:id,choice,message:JSON.parse(raw)})},
        close(){this.readyState=3;if(client===this)client=null;this.onclose?.()}
      };
      client=connection;
      queueMicrotask(()=>{if(client===connection){connection.readyState=1;connection.onopen?.()}});
      return connection;
    },
    async close(){
      clearInterval(ping);await send({type:'leave'});channel.close();
    }
  };
}
