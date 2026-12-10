'use strict';
const fs=require('node:fs'),path=require('node:path');
module.exports=function({dir,getItem,trailers,canRun=()=>true,onEvent=()=>{},autoStart=true,clock=Date.now}){
 const file=path.join(dir,'automatic-trailers.json'),retryFile=path.join(dir,'automatic-trailer-retries.json');
 const pending=new Set(fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):[]);
 const retries=fs.existsSync(retryFile)?JSON.parse(fs.readFileSync(retryFile,'utf8')):{};
 let timer,busy=false,closed=false;const cancelled=new Set();
 function save(){
  fs.writeFileSync(retryFile+'.tmp',JSON.stringify(retries));fs.renameSync(retryFile+'.tmp',retryFile);
  fs.writeFileSync(file+'.tmp',JSON.stringify([...pending]));fs.renameSync(file+'.tmp',file);
 }
 // Older retry entries become blocked failures without another network attempt.
 let migrated=false;for(const id of Object.keys(retries)){if(pending.delete(id))migrated=true;}if(migrated)save();
 function enqueue(ids,{manual=false}={}){
  let changed=false;
  for(const id of ids){let item=getItem(id);const seen=new Set();while(item?.inItem&&!seen.has(item.id)){seen.add(item.id);item=getItem(item.inItem);}if(item&&require('./metadata.cjs').supportsMetadata(item)&&(!retries[item.id]||manual)&&!pending.has(item.id)){if(manual)delete retries[item.id];cancelled.delete(item.id);pending.add(item.id);changed=true;}}
  if(changed)save();return changed;
 }
 async function tick(){
  if(closed||busy||!pending.size||!canRun()||trailers.isBusy())return;
  const id=[...pending].find(id=>!retries[id]||retries[id].due<=clock());if(id===undefined)return;
  busy=true;
  try{
   const item=getItem(id);
   if(item){
    try{
     const result=await trailers.admin('downloadTrailer',[],{id},'POST');await trailers.idle();
     if(closed||cancelled.has(id))return; // Shutdown cancellation is resumed on the next launch.
     if(result?.body?.jobId&&trailers.jobs){
      const job=trailers.jobs().find(j=>j.id===result.body.jobId);
      // Explicit cancellation is respected; failures require a manual retry.
      if(!job||!['completed','cancelled'].includes(job.status))throw Error(job?.message||'لم يكتمل تنزيل الإعلان');
     }
    }catch(error){
     if(closed||cancelled.has(id))return;
     const attempts=(retries[id]?.attempts||0)+1;
     retries[id]={attempts,failedAt:clock(),message:String(error.message).slice(0,500),name:item.name};pending.delete(id);save();
     onEvent('فشل إعلان '+item.name+': '+error.message+'؛ لن تعاد المحاولة إلا بطلب يدوي','warning');return;
    }
   }
   pending.delete(id);delete retries[id];save();
  }finally{busy=false;}
 }
 async function loop(){try{await tick();}catch{onEvent('تعذر حفظ قائمة الإعلانات التلقائية؛ ستعاد المحاولة','warning');}finally{if(!closed)timer=setTimeout(loop,2000);}}
 if(autoStart)timer=setTimeout(loop,2000);
 return {enqueue,tick,failed:()=>Object.entries(retries).map(([id,value])=>({id,...value,message:value.message||'فشل سابقًا؛ بانتظار إعادة تحميل يدوية'})),isFailed:id=>!!retries[id],cancel(ids=[...pending]){for(const id of ids){cancelled.add(id);pending.delete(id);}save();},pending:()=>[...pending],close(){closed=true;clearTimeout(timer);}};
};
