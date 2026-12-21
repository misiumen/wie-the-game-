"use strict";
const ambient=(()=>{
 // Długości pętli bez sekundowych zakładek po obu stronach nagrania.
 const tracks=[['narew',53],['pastwisko',79],['siodemka',61],['spod_ziemi',71]];
 const endingsMood={home:.03,missing:.38,scar:.46,names:.65,queue:.74,keeper:.92,
  stranger:.69,son:.86,company:1,widow:.49,pencil:.83,hp:.87,san:1};
 const below=new Set(['fatherDown','soloDown','hall','two','answer','lift']);
 const clamp=x=>Math.max(0,Math.min(1,x));
 function darkness(s){
  if(!s)return 0;
  const ch=chapter(s.node),f=s.flags;
  const loss=1-s.san/RPG.heroes.find(h=>h.id===s.hero).maxSan;
  const end=s.ending||(ch===6?winterEnd(s):null);
  if(end)return clamp(endingsMood[end]+.16*loss);
  let d=[.02,.06,.17,.34,.29,.45][ch]+.39*loss;
  if(f.hurtEar||f.hand)d+=.045;
  if(f.pact&&!f.wire&&!f.plain&&!f.bridge)d+=.12;
  if(f.keep)d+=.09;
  if(f.keepLostDance||f.armyGirl||f.folkSong)d+=.06;
  if(f.leak||f.smugMarket)d+=.16;
  if(f.wire)d+=.17;
  if(f.bridge)d+=.09;
  if(f.plain)d-=.06;
  if(below.has(s.node))d+=.14;
  if(f.free)d-=.11;
  if(f.bound||f.buried)d+=.12;
  if(f.visitor)d+=.25;
  if(f.closed)d-=.21;
  if(f.open)d+=.18;
  return clamp(d);
 }
 function mix(s){
  const d=darkness(s);
  const iron=s&&chapter(s.node)===3&&!s.ending ? .14 : 0;
  return [.85-.60*d, .51*(1-clamp(d/.72))**1.5,
   .59*clamp((d-.07)/.56)+iron, .93*clamp((d-.26)/.74)];
 }
 // Kompresja MP3 może zmienić próbki na styku. Wygładzamy końcówkę
 // przy użyciu tej samej frazy nagranej również przed początkiem pętli.
 function seamless(buffer,seconds){
  const rate=buffer.sampleRate,n=Math.round(.18*rate),end=(1+seconds)*rate;
  if(buffer.length<end)throw Error('Niepełne nagranie');
  for(let c=0;c<buffer.numberOfChannels;c++){
   const data=buffer.getChannelData(c);
   for(let i=0;i<n;i++){
    const t=.5-.5*Math.cos(Math.PI*i/(n-1));
    data[end-n+i]=data[end-n+i]*(1-t)+data[rate-n+i]*t;
   }
  }
  return buffer;
 }
 function create(onChange){
  let ctx,master,loading,timer,enabled=false,away=false,values=mix(null);
  const layers=[];
  const audible=()=>enabled&&!away&&!document.hidden;
  function update(s){
   const next=mix(s);
   layers.forEach((gain,i)=>{
    if(next[i]!==values[i])gain.setTargetAtTime(next[i],ctx.currentTime,2.1);
   });
   values=next;
  }
  async function load(){
   const buffers=await Promise.all(tracks.map(async ([name,seconds])=>{
    const response=await fetch('assets/'+name+'.mp3');
    if(!response.ok)throw Error('Brak nagrania '+name);
    return seamless(await ctx.decodeAudioData(await response.arrayBuffer()),seconds);
   }));
   const when=ctx.currentTime+.04;
   buffers.forEach((buffer,i)=>{
    const source=ctx.createBufferSource(),layer=ctx.createGain();
    source.buffer=buffer;
    source.loop=true;
    source.loopStart=1;
    source.loopEnd=1+tracks[i][1];
    layer.gain.value=0;
    layer.gain.setTargetAtTime(values[i],when,.9);
    layers.push(layer.gain);
    source.connect(layer);
    layer.connect(master);
    source.start(when,1);
   });
  }
  function stop(){
   if(!audible())ctx.suspend().catch(()=>{});
  }
  function failed(err){
   console.warn('Nie udało się uruchomić muzyki',err);
   enabled=false;
   onChange(false);
   if(ctx)stop();
  }
  function sync(){
   clearTimeout(timer);
   if(!ctx)return;
   if(!audible()){
    master.gain.setTargetAtTime(0,ctx.currentTime,.028);
    if(away||document.hidden)stop();
    else timer=setTimeout(stop,180);
    return;
   }
   ctx.resume().catch(failed);
   master.gain.setTargetAtTime(.62,ctx.currentTime,.3);
   if(!loading)loading=load().catch(err=>{loading=null;failed(err)});
  }
  function toggle(){
   if(!ctx){
    const Context=window.AudioContext||window.webkitAudioContext;
    try{ctx=new Context({sampleRate:24000})}
    catch{try{ctx=new Context()}catch(err){failed(err);return}}
    master=ctx.createGain();
    master.gain.value=0;
    master.connect(ctx.destination);
   }
   enabled=!enabled;
   onChange(enabled);
   sync();
  }
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',()=>{away=true;sync()});
  window.addEventListener('pageshow',()=>{away=false;sync()});
  return {toggle,update};
 }
 return {create,darkness,mix};
})();
