// A hybrid phrase is already synthesized in full before the server sends
// its length and a burst of small PCM packets. Play it as one sound. This
// removes a resampler boundary every 250 ms, even on a 44.1 kHz device.
export function collectPhrase(ms){
  const size=Math.round(ms*24);
  if(!Number.isSafeInteger(size)||size<1||size>24000*60)throw Error('Invalid duration');
  const pcm=new Int16Array(size);
  let used=0;
  return samples=>{
    if(used+samples.length>size)throw Error('Invalid packet');
    pcm.set(samples,used);
    used+=samples.length;
    return used===size?pcm:null;
  };
}

// A short opening like "du" may end before the explanation is ready.
// Wait only until the next phrase header or end of reply, with a hard cap.
export function openingWait(duration,paced=false){
  // The slower voice gives the next phrase more time to arrive.
  const target=paced?980:1350;
  return Math.max(0,Math.min(paced?220:600,target-Math.round(duration*1000)));
}

// Absorb lateness in the injected silence only. Never advance past speech.
export function schedule(now,next,first,gapMs){
  const lead=first ? .06 : .016;
  const at=Math.max(next,now+lead);
  const late=first?0:Math.max(0,at-next);
  const skip=Math.max(0,Math.min(Math.floor(late*24000),Math.round(gapMs*24)));
  return {at,skip};
}

// Keep the context at the device rate for output and echo cancellation.
// Only microphone samples need conversion to the model's 24 kHz input.
// A windowed sinc with precomputed phases keeps out-of-band input out of
// speech. Carry time and samples across worklet blocks, including at 44.1k.
export const micSource=`
class LivMic extends AudioWorkletProcessor {
  constructor(){
    super();
    this.chunk=new Int16Array(1440);this.n=0;
    this.line=new Float32Array(64);this.pos=0;this.phase=0;
    const cutoff=Math.min(.46,10000/sampleRate);
    this.taps=Array.from({length:64},(_,p)=>{
      const h=new Float32Array(64);
      let sum=0;
      for(let i=0;i<64;i++){
        const x=i-31-p/64;
        const sinc=x===0?2*cutoff:Math.sin(2*Math.PI*cutoff*x)/(Math.PI*x);
        h[i]=sinc*(.5-.5*Math.cos(2*Math.PI*i/63));sum+=h[i];
      }
      for(let i=0;i<64;i++)h[i]/=sum;
      return h;
    });
  }
  write(x){
    this.chunk[this.n++]=Math.round(Math.max(-1,Math.min(1,x))*32767);
    if(this.n===this.chunk.length){
      this.port.postMessage(this.chunk.buffer,[this.chunk.buffer]);
      this.chunk=new Int16Array(1440);this.n=0;
    }
  }
  process(inputs){
    const a=inputs[0]?.[0];
    if(!a)return true;
    for(let j=0;j<a.length;j++){
      if(sampleRate===24000){this.write(a[j]);continue;}
      this.line[this.pos]=a[j];
      this.phase+=24000;
      while(this.phase>=sampleRate){
        this.phase-=sampleRate;
        const h=this.taps[Math.floor(this.phase*64/24000)];
        let x=0;
        for(let i=0;i<64;i++)x+=h[i]*this.line[(this.pos-i)&63];
        this.write(x);
      }
      this.pos=(this.pos+1)&63;
    }
    return true;
  }
}
registerProcessor('liv-mic',LivMic);`;

// Each packet represents 60 ms of echo-cancelled microphone input. Two
// sustained packets soften Liv while we wait for server speech detection.
// A click or a cough must never discard the response or clear the board.
export function micActivity(){
  let floor=.003,streak=0;
  return (pcm,playing)=>{
    let power=0;
    for(const sample of pcm)power+=sample*sample;
    const rms=Math.sqrt(power/pcm.length)/32768;
    const active=rms>Math.max(.021,floor*4);
    if(!active&&!playing)floor=.88*floor+.12*rms;
    streak=playing&&active?streak+1:0;
    return streak>=2;
  };
}
