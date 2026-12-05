let context=null,master=null,noise=null;
function audioGraph(){
 if(typeof window==='undefined')return null;
 const Audio=window.AudioContext||window.webkitAudioContext;
 if(!Audio)return null;
 if(!context){context=new Audio();master=context.createGain();master.gain.value=.7;master.connect(context.destination);}
 if(context.state==='suspended')context.resume();
 return context;
}
function output(){
 const ctx=audioGraph();if(!ctx)return null;
 const volume=window.__saltlineVolume;
 master.gain.setTargetAtTime(typeof volume==='number'?volume:.7,ctx.currentTime,.04);
 return ctx;
}
function noiseBuffer(ctx){
 if(noise)return noise;
 noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.45),ctx.sampleRate);
 const data=noise.getChannelData(0);
 for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,1.8);
 return noise;
}
function burst(ctx,{duration=.16,frequency=900,gain=.18,type='bandpass'}={}){
 const source=ctx.createBufferSource();source.buffer=noiseBuffer(ctx);
 const filter=ctx.createBiquadFilter();filter.type=type;filter.frequency.value=frequency;
 const amp=ctx.createGain(),now=ctx.currentTime;
 amp.gain.setValueAtTime(.0001,now);amp.gain.exponentialRampToValueAtTime(gain,now+.008);amp.gain.exponentialRampToValueAtTime(.0001,now+duration);
 source.connect(filter);filter.connect(amp);amp.connect(master);source.start(now);source.stop(now+duration+.02);
}
function tone(ctx,{frequency=180,end=frequency,duration=.2,wave='sine',gain=.12,delay=0}={}){
 const osc=ctx.createOscillator(),amp=ctx.createGain(),now=ctx.currentTime+delay;
 osc.type=wave;osc.frequency.setValueAtTime(frequency,now);osc.frequency.exponentialRampToValueAtTime(Math.max(20,end),now+duration);
 amp.gain.setValueAtTime(.0001,now);amp.gain.exponentialRampToValueAtTime(gain,now+.012);amp.gain.exponentialRampToValueAtTime(.0001,now+duration);
 osc.connect(amp);amp.connect(master);osc.start(now);osc.stop(now+duration+.03);
}
export function playShot(){const c=output();if(!c)return;burst(c,{duration:.19,frequency:1250,gain:.34});tone(c,{frequency:95,end:42,duration:.16,wave:'triangle',gain:.23});}
export function playHit(){const c=output();if(!c)return;tone(c,{frequency:740,end:420,duration:.08,wave:'square',gain:.055});}
export function playRelay(){const c=output();if(!c)return;[440,660,880,1320].forEach((frequency,i)=>tone(c,{frequency,end:frequency*1.08,duration:.24,wave:'sine',gain:.075,delay:i*.075}));}
export function playDamage(){const c=output();if(!c)return;tone(c,{frequency:105,end:48,duration:.34,wave:'sawtooth',gain:.16});burst(c,{duration:.22,frequency:260,gain:.09});}
export function playReload(){const c=output();if(!c)return;[0,.22,.68,1.08].forEach((delay,i)=>burst(c,{duration:.07,frequency:i===2?420:1100,gain:.07,type:'highpass'}));}
export function setGameVolume(value){if(typeof window!=='undefined')window.__saltlineVolume=Math.max(0,Math.min(1,value));if(master&&context)master.gain.setTargetAtTime(Math.max(0,Math.min(1,value)),context.currentTime,.04);}
