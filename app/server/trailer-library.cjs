'use strict';
const fs=require('node:fs'),path=require('node:path');
module.exports=function({dir,getItems,getSections,getItem,trailers,automatic,inspect=folder=>fs.promises.readdir(folder)}){
 const file=path.join(dir,'trailer-library.json');let saved={};try{saved=JSON.parse(fs.readFileSync(file,'utf8'));}catch{}
 const systemUpdate=require('./admin-system-update.cjs')(path.dirname(dir));
 const toolUpdater=require('./trailer-tool-updater.cjs')({base:path.dirname(dir)});let updatingTool=false;
 const checking=new Set(),processed=new Set(),probeQueue=new Map();let active=0;
 const supported=require('./metadata.cjs').supportsMetadata;
 const persist=()=>{fs.writeFileSync(file+'.tmp',JSON.stringify(saved));fs.renameSync(file+'.tmp',file);};
 function refreshJobs(){let changed=false;for(const j of trailers.jobs())if(j.status==='completed'&&!processed.has(j.id)){processed.add(j.id);const item=getItem(j.itemId);if(item){saved[item.id]={path:item.path,found:true,at:Date.now()};changed=true;}}if(changed)persist();}
 function cached(item){const value=saved[item.id];return value?.path===item.path?value:null;}
 function present(item){const value=cached(item);return !!value&&!value.error&&value.found!==false;}
 function schedule(items){probeQueue.clear();for(const item of items)if(!cached(item)&&!checking.has(item.path))probeQueue.set(item.id,{...item});drain();}
 function drain(){if(active)return;const entry=probeQueue.entries().next();if(entry.done)return;const [id,item]=entry.value;probeQueue.delete(id);if(cached(item)){drain();return;}active=1;checking.add(item.path);const before=saved[id];Promise.resolve().then(()=>inspect(item.path)).then(names=>({path:item.path,at:Date.now(),found:names.some(n=>/(?:trailer|preview|إعلان|اعلان).*\.(mp4|mkv|webm|mov|avi)$/i.test(n))}),()=>({path:item.path,at:Date.now(),found:false,error:true})).then(value=>{if(saved[id]!==before||getItem(id)?.path!==item.path)return;saved[id]=value;persist();}).catch(()=>{}).finally(()=>{active=0;checking.delete(item.path);drain();});}
 function rows(body){const q=String(body.query||'').normalize('NFKC').toLowerCase().trim(),section=String(body.section||'');return getItems().map(i=>getItem(i.id)||i).filter(supported).filter(i=>(!q||String(i.name).normalize('NFKC').toLowerCase().includes(q))&&(!section||String(i.sectionId)===section)&&(!body.kind||(/^series/.test(i.type)?'series':'movie')===body.kind)).sort((a,b)=>Number(b.createdAt||0)-Number(a.createdAt||0));}
 return {adminReads:new Set(['trailerLibraryStatus','checkTrailerTool','systemUpdateState']),adminActions:new Set(['checkSystemUpdate','installSystemUpdate','recoverSystemUpdate','finishSystemUpdate','installTrailerTool','trailerLibrary','recheckTrailerLibrary','queueTrailerLibrary','stopTrailerLibrary','cancelTrailerItem']),async admin(action,args,body={},method){
  if(!['systemUpdateState','checkSystemUpdate','installSystemUpdate','recoverSystemUpdate','finishSystemUpdate','checkTrailerTool','installTrailerTool','trailerLibraryStatus','trailerLibrary','recheckTrailerLibrary','queueTrailerLibrary','stopTrailerLibrary','cancelTrailerItem'].includes(action))return;
  const systemActions={systemUpdateState:'state',checkSystemUpdate:'check',installSystemUpdate:'apply',recoverSystemUpdate:'recover',finishSystemUpdate:'stop'};if(systemActions[action]){if(action!=='systemUpdateState'&&method!=='POST')throw Object.assign(Error('طريقة الطلب غير صالحة'),{status:405});return {body:await systemUpdate(systemActions[action])};}
  if(action==='checkTrailerTool')return {body:await toolUpdater.check()};
  if(action==='installTrailerTool'){if(method!=='POST')throw Object.assign(Error('طريقة الطلب غير صالحة'),{status:405});if(updatingTool||trailers.isBusy?.())throw Error('انتظر انتهاء تحميل الإعلان أو تحديث الأداة الجاري');updatingTool=true;try{return {body:await toolUpdater.install(String(body.version||''))};}finally{updatingTool=false;}}
  refreshJobs();
  if(action==='trailerLibraryStatus'){const jobs=trailers.jobs(),pending=automatic.pending();return {body:{jobs:jobs.slice(-100),jobsTotal:jobs.length,failed:(automatic.failed?.()||[]).slice(-100),failedTotal:(automatic.failed?.()||[]).length,pendingTotal:pending.length,pending:pending.slice(0,100).map(id=>({id,name:getItem(id)?.name||id})),sections:getSections().map(s=>({id:s.id,name:s.name}))}};}
  if(method!=='POST')throw Object.assign(Error('طريقة الطلب غير صالحة'),{status:405});
  if(action==='stopTrailerLibrary'){automatic.cancel();trailers.cancelAll();return {body:{msg:'ok'}};}
  if(action==='cancelTrailerItem'){const id=String(body.id);automatic.cancel([id]);trailers.cancelItems([id]);return {body:{msg:'ok'}};}
  let list=rows(body);
  if(action==='recheckTrailerLibrary'){const ids=new Set(Array.isArray(body.ids)?body.ids.slice(0,100):[]),selected=list.filter(i=>ids.has(i.id));if(selected.some(i=>checking.has(i.path)))throw Error('انتظر اكتمال التحقق الجاري ثم أعد المحاولة');for(const item of selected)delete saved[item.id];persist();schedule(selected);return {body:{msg:'ok',total:selected.length}};}
  if(action==='trailerLibrary'){
   const filtered=list.filter(i=>body.state==='present'?present(i):body.state==='missing'?!present(i):true),offset=Math.max(0,Math.floor(Number(body.offset)||0)),page=filtered.slice(offset,offset+100);schedule(page);
   return {body:{total:filtered.length,unknown:list.filter(i=>!cached(i)).length,items:page.map(i=>({id:i.id,name:i.name,hasTrailer:present(i),checked:!!cached(i),checkError:cached(i)?.error===true,failed:automatic.isFailed?.(i.id)===true}))}};
  }
  if(body.mode==='retry'){list=list.filter(i=>i.id===String(body.id));if(list.length!==1)throw Error('اختر محتوى موجودًا لإعادة تحميل إعلانه');}
  else if(body.mode==='visible'){const ids=new Set(Array.isArray(body.ids)?body.ids.slice(0,100):[]);list=list.filter(i=>ids.has(i.id));}
  else if(!['newest','all'].includes(body.mode))throw Error('خيار غير صالح');
  list=list.filter(i=>!present(i)&&(body.mode==='retry'||!automatic.isFailed?.(i.id)));if(body.mode==='newest')list=list.slice(0,100);
  automatic.enqueue(list.map(i=>i.id),{manual:body.mode==='retry'});return {body:{msg:'ok',total:list.length}};
 }};
};
