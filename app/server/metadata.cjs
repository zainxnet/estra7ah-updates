'use strict';
const crypto=require('node:crypto');
function hasContent(item){try{const c=JSON.parse(item.content?.contentJSON||'{}');return Boolean(c.descArabic||c.descEnglish||c.content_id||c.Runtime||c.ReleaseDate);}catch{return false;}}
function addedAt(item){for(const value of [item.addedAt,item.createdAt]){if(value===undefined||value===null||value==='')continue;const number=Number(value);if(Number.isFinite(number)&&number>0)return number<1e12?number*1000:number;const date=Date.parse(value);if(Number.isFinite(date))return date;}return 0;}
function newestFirst(rows){return rows.map((item,index)=>({item,index})).sort((a,b)=>addedAt(b.item)-addedAt(a.item)||b.index-a.index).map(entry=>entry.item);}
function supportsMetadata(item){return !!item&&!/\.(?:mp3|wav|ogg|aac|m4a|flac|wma|opus)$/i.test(item.path||'')&&require('./catalog-items.cjs').visible(item)&&(['movie','series'].includes(require('./public-catalog.cjs').publicType(item.type))||/^series\./.test(require('./public-catalog.cjs').publicType(item.type)))&&(!item.inItem||item.inItem==='null')}
module.exports=function({settingsDir,items,getKey,saveContent,savePoster,saveActors,hasArtwork,getLookupName,getCanonicalId=id=>id,getRelatedIds=id=>[id],getCandidateIds=()=>items.keys(),getAllCandidateIds=()=>items.keys(),hasFolderIcon=async()=>false,ensureIcon,hasArabicIcon=async()=>false,request,lookupFallback,translateTitle,rebuildIcon,translateDescription,canTranslateDescription,onEvent=()=>{},onArtworkEvent=onEvent,concurrency=3,backgroundDelay=()=>0,requestIntervalMs=100,retryDelayMs=1000}){
 const fs=require('node:fs'),path=require('node:path'),settingsFile=settingsDir&&path.join(settingsDir,'metadata-settings.json');
 let automaticEnabled=true;
 if(settingsFile&&fs.existsSync(settingsFile))automaticEnabled=JSON.parse(fs.readFileSync(settingsFile,'utf8')).automaticEnabled!==false;
 function setAutomatic(enabled){if(typeof enabled!=='boolean')throw fail('قيمة الخيار غير صالحة');if(settingsFile){fs.mkdirSync(settingsDir,{recursive:true});fs.writeFileSync(settingsFile+'.tmp',JSON.stringify({automaticEnabled:enabled}));fs.renameSync(settingsFile+'.tmp',settingsFile);}automaticEnabled=enabled;if(!enabled)jobs.filter(j=>j.automatic).forEach(cancel);return {body:{msg:'ok',automaticEnabled}};}
 const jobs=[],queue=[],controllers=new Map();const workers=Math.max(1,Math.min(3,Number(concurrency)||3));
 let running=false,closed=false,nextRequestAt=0,cooldownUntil=0,requestGate=Promise.resolve();
 const mediaType=type=>require('./public-catalog.cjs').publicType(type);
 const supported=supportsMetadata;
 const canonicalId=id=>getCanonicalId(id)??id;
 const relatedIds=id=>[...new Set([id,...(getRelatedIds(id)||[])])];
 const alreadySynced=item=>hasContent(item)||relatedIds(item.id).some(id=>{const related=items.get(id);return related&&hasContent(related);});
 function newestSharedFirst(rows){return rows.map((item,index)=>({item,index,added:relatedIds(item.id).reduce((latest,id)=>{const related=id===item.id?item:items.get(id);return related?Math.max(latest,addedAt(related)):latest;},addedAt(item))})).sort((a,b)=>b.added-a.added||b.index-a.index).map(entry=>entry.item);}
 const fail=(message,status=400)=>Object.assign(Error(message),{status});
 const normal=require('./metadata-titles.cjs').normalize;
 const isArabic=value=>{if(typeof value!=='string')return false;const letters=value.match(/\p{L}/gu)||[];return letters.length>0&&letters.filter(c=>/\p{Script=Arabic}/u.test(c)).length/letters.length>=.3;};
 const cancelled=()=>Object.assign(Error('أوقفت مزامنة البيانات'),{code:'CANCELLED'});
 function check(job){if(closed||job.cancelled||job.status==='interrupted'||controllers.get(job.id)?.signal.aborted)throw cancelled();}
 function pause(ms,signal){if(signal?.aborted)return Promise.reject(cancelled());return new Promise((resolve,reject)=>{const finish=error=>{clearTimeout(timer);signal?.removeEventListener('abort',abort);error?reject(error):resolve();};const abort=()=>finish(cancelled());const timer=setTimeout(()=>finish(),Math.max(0,ms));signal?.addEventListener('abort',abort,{once:true});});}
 async function admit(job){const gate=requestGate.then(async()=>{check(job);while(Math.max(nextRequestAt,cooldownUntil)>Date.now())await pause(Math.max(nextRequestAt,cooldownUntil)-Date.now(),controllers.get(job.id)?.signal);check(job);nextRequestAt=Date.now()+Math.max(0,requestIntervalMs,backgroundDelay());});requestGate=gate.catch(()=>{});return gate;}
 async function api(route,params,job){
  for(let attempt=0;;attempt++){
   await admit(job);
   try{
    let result;
    if(request)result=await request(route,params,{signal:controllers.get(job.id)?.signal});
    else{
     const key=getKey();if(!key)throw fail('أدخل مفتاح TMDB في التحكم بالعناصر',422);
     const url=new URL('https://api.themoviedb.org/3/'+route);url.searchParams.set('api_key',key);for(const [key,value]of Object.entries(params||{}))url.searchParams.set(key,value);
     let response;try{response=await fetch(url,{signal:AbortSignal.any([controllers.get(job.id).signal,AbortSignal.timeout(15000)])});}catch{check(job);throw fail('تعذر الاتصال بخدمة بيانات المحتوى',503);}
     if(!response.ok){const error=fail(response.status===401?'مفتاح بيانات المحتوى غير صالح':response.status===429?'بلغت خدمة البيانات حد الطلبات؛ ستُستأنف المحاولة تلقائياً':'تعذر جلب بيانات المحتوى',response.status);const retry=response.headers.get('retry-after');if(retry)error.retryAfterMs=/^\d+(?:\.\d+)?$/.test(retry)?Number(retry)*1000:Math.max(0,Date.parse(retry)-Date.now());throw error;}
     result=await response.json();
    }
    check(job);return result;
   }catch(error){check(job);if(attempt>=2||![429,500,502,503,504].includes(error.status))throw error;const delay=Math.max(retryDelayMs*2**attempt,Number(error.retryAfterMs)||0);cooldownUntil=Math.max(cooldownUntil,Date.now()+delay);job.retryAt=new Date(cooldownUntil).toISOString();onEvent((error.status===429?'طلب مزود البيانات تقليل السرعة':'تعذر الاتصال مؤقتاً بمزود البيانات')+'؛ إعادة المحاولة بعد '+Math.ceil(delay/1000)+' ثانية','warning');}
  }
 }
 async function fillDescription(data,existing,arabicOverview,item,job){
  if((!job.replaceData||job.preserveExisting)&&isArabic(existing.descArabic)){data.descArabic=existing.descArabic;if(existing.descriptionTranslation)data.descriptionTranslation=existing.descriptionTranslation;else delete data.descriptionTranslation;return;}
  delete data.descriptionTranslation;data.descArabic=isArabic(arabicOverview)?arabicOverview:'';
  const source=typeof data.descEnglish==='string'?data.descEnglish.trim():'';if(data.descArabic||!source||typeof translateDescription!=='function'){if(!data.descArabic&&isArabic(existing.descArabic)){data.descArabic=existing.descArabic;if(existing.descriptionTranslation)data.descriptionTranslation=existing.descriptionTranslation;}return;}
  try{if(typeof canTranslateDescription==='function'&&!canTranslateDescription()){if(isArabic(existing.descArabic)){data.descArabic=existing.descArabic;if(existing.descriptionTranslation)data.descriptionTranslation=existing.descriptionTranslation;}if(job.rebuildIcon){job.warnings++;onEvent('لم يُترجم وصف '+item.name+'؛ فعّل ترجمة الوصف واضبط مفتاح Gemini في التحكم بالعناصر','warning');}return;}check(job);const result=await translateDescription({text:source,title:item.name,force:job.rebuildIcon===true});check(job);if(!isArabic(result?.text))throw Error('Invalid Arabic translation');data.descArabic=result.text.trim();data.descriptionTranslation={provider:typeof result.provider==='string'&&result.provider?result.provider:'Gemini',sourceHash:crypto.createHash('sha256').update(source).digest('hex')};onEvent('تمت ترجمة وصف المحتوى إلى العربية: '+item.name,'success');}
  catch(error){if(error.code==='CANCELLED')throw error;if(isArabic(existing.descArabic)){data.descArabic=existing.descArabic;if(existing.descriptionTranslation)data.descriptionTranslation=existing.descriptionTranslation;}job.warnings++;onEvent('تعذرت ترجمة الوصف إلى العربية: '+item.name+'؛ احتُفظ بالوصف الإنجليزي وبقية البيانات، ويمكن إعادة المزامنة لاحقًا','warning');}
 }
 function notifyRelated(job,key,item){job[key]=[...new Set([...job[key],...relatedIds(item.id)])].slice(-200);}
 function posterReady(job,item){notifyRelated(job,'posterReadyIds',item);}
 function saved(job,item){job.completed++;notifyRelated(job,'completedIds',item);onEvent('تم حفظ بيانات: '+item.name,'success');}
 async function saveFallback(item,job,existing,record){
  check(job);
  const sourceName=require('./metadata-fallback.cjs').labels[record.provider];
  const data={...existing,content_id:record.provider+':'+record.providerId,titleArabic:record.title,descArabic:record.description||'',descEnglish:'',ReleaseDate:record.releaseDate||record.year,Runtime:record.runtime||'',castEnglish:record.cast||[],directedByEnglish:record.directors||[],tagsArabic:record.genres||[],metadataSource:{provider:record.provider,id:record.providerId,url:record.sourceURL,checkedAt:new Date().toISOString()}};
  delete data.tmdbType;delete data.titleTranslation;delete data.descriptionTranslation;
  if(job.preserveExisting){for(const field of ['titleArabic','descArabic'])if(isArabic(existing[field]))data[field]=existing[field];for(const field of ['castEnglish','directedByEnglish'])if(Array.isArray(existing[field])&&existing[field].length)data[field]=existing[field];}
  await saveContent(item.id,{...item.content,contentJSON:JSON.stringify(data),year:Number(record.year)});saved(job,item);
  onEvent('مصدر بيانات '+item.name+': '+sourceName+' — '+record.sourceURL,'success');
  // Public-page fallback imports descriptive data only; existing artwork remains reusable.
  onArtworkEvent('حُفظت بيانات '+item.name+' من '+sourceName+'؛ استيراد صور البوستر والممثلين من هذا المصدر غير مدعوم حاليًا','info');
  if(job.rebuildIcon&&rebuildIcon&&hasArtwork&&await hasArtwork(item)){check(job);const arabicIcon=job.preserveExisting?await hasArabicIcon(item):false;check(job);if(arabicIcon===false){await rebuildIcon(item.id);onArtworkEvent('طُلب تحديث الأيقونة من الصورة الموجودة بعد حفظ البيانات: '+item.name,'success');}}
 }
 async function sync(item,job){
  check(job);
  // A local poster is not evidence that the film or series metadata was synchronized.
  if(job.incomplete&&alreadySynced(item)){if(ensureIcon){check(job);await ensureIcon(item.id);job.iconsQueued++;onArtworkEvent('طُلب تجهيز الأيقونة الناقصة: '+item.name,'success');}else job.skipped++;return;}
  if(job.onlyMissing&&alreadySynced(item)){job.skipped++;return;}
  let existing={};try{existing=JSON.parse(item.content?.contentJSON||'{}')||{};}catch{}
  const lookupName=getLookupName?getLookupName(item):item.name;
  let kind=mediaType(item.type)==='series'||/^series\./.test(mediaType(item.type))||/\bS\d{1,3}(?:E\d{1,3})?\b/i.test(lookupName)?'tv':'movie';
  const year=/\b(19\d{2}|20\d{2})\b/.exec(lookupName)?.[0],query=cleanTitle(lookupName);
  const known=!job.askChoice&&['movie','tv'].includes(existing.tmdbType)&&/^\d+$/.test(String(existing.content_id));if(known)kind=existing.tmdbType;
  const verified=!known&&require('./metadata-titles.cjs').verified(query,year,kind);
  let id;
  if(job.selection){id=job.selection.id;kind=job.selection.kind;}
  else if(known)id=Number(existing.content_id);
  else if(verified&&!job.askChoice)id=verified.id;
  else{
   try{const match=await require('./metadata-match.cjs')({query,year,kind,autoSelect:!job.askChoice,api:(route,params)=>api(route,params,job)});id=match.id;kind=match.kind;}
   catch(error){if(error.status!==404||typeof lookupFallback!=='function')throw error;check(job);onEvent('لم تتأكد مطابقة TMDB؛ جار فحص المصادر الاحتياطية: '+item.name,'info');const record=await lookupFallback({query,year,kind,signal:controllers.get(job.id)?.signal});check(job);if(!record)throw error;if(!require('./metadata-fallback.cjs').labels[record.provider]||!require('./metadata-fallback.cjs').identity(record,{query,year,kind}))throw fail('لم تتأكد هوية بيانات المصدر الاحتياطي',409);require('./metadata-fallback.cjs').safeURL(record.sourceURL);await saveFallback(item,job,existing,record);return;}
  }
  const keepCast=job.preserveExisting&&Array.isArray(existing.castEnglish)&&existing.castEnglish.some(name=>typeof name==='string'&&name.trim());
  const keepDirector=job.preserveExisting&&Array.isArray(existing.directedByEnglish)&&existing.directedByEnglish.length>0;
  const [en,ar]=await Promise.all([api(kind+'/'+id,{language:'en-US',...(!keepCast||!keepDirector?{append_to_response:'credits'}:{})},job),api(kind+'/'+id,{language:'ar-SA'},job)]);
  if(verified&&!job.selection&&!job.askChoice&&(normal(en.original_name)!==normal(verified.original)||!(en.origin_country||[]).includes(verified.country||'TR')||!String(en.first_air_date||'').startsWith(verified.year)))throw fail('تعذر التحقق من هوية المسلسل وسنة عرضه؛ لم تحفظ بيانات غير مؤكدة',409);

  const data={...existing,metadataSource:{provider:'tmdb',id:String(id),url:'https://www.themoviedb.org/'+kind+'/'+id},descArabic:'',descEnglish:en.overview||existing.descEnglish||'',content_id:String(id),Runtime:String(en.runtime||en.episode_run_time?.[0]||''),ReleaseDate:en.release_date||en.first_air_date||'',castEnglish:(en.credits?.cast||[]).slice(0,20).map(actor=>actor.name),directedByEnglish:(en.credits?.crew||[]).filter(actor=>actor.job==='Director').map(actor=>actor.name),tagsArabic:(ar.genres||[]).map(genre=>genre.name),imdbRating:String(en.vote_average||0),imdbVotes:String(en.vote_count||0),tmdbType:kind};
  data.titleArabic=isArabic(ar.title||ar.name)?(ar.title||ar.name).trim():'';delete data.titleTranslation;let titleTranslationFailed=false;
  if(keepCast)data.castEnglish=existing.castEnglish;if(keepDirector)data.directedByEnglish=existing.directedByEnglish;
  if(job.preserveExisting&&isArabic(existing.titleArabic)){data.titleArabic=existing.titleArabic;if(existing.titleTranslation)data.titleTranslation=existing.titleTranslation;}
  if(job.rebuildIcon&&!data.titleArabic)try{if(!translateTitle)throw Error('خدمة ترجمة الأسماء غير متاحة');const translated=await translateTitle({title:cleanTitle(en.title||en.name||lookupName),kind,force:true});check(job);if(!isArabic(translated?.text))throw Error('لم تصل ترجمة عربية صالحة');data.titleArabic=translated.text.trim();data.titleTranslation={provider:translated.provider||'Gemini'};onEvent('تمت ترجمة اسم العمل: '+data.titleArabic,'success');}catch(error){if(error.code==='CANCELLED')throw error;titleTranslationFailed=true;if(isArabic(existing.titleArabic)){data.titleArabic=existing.titleArabic;if(existing.titleTranslation)data.titleTranslation=existing.titleTranslation;}job.warnings++;onEvent('تعذرت ترجمة اسم العمل: '+item.name+'؛ '+error.message,'warning');}
  if(en.poster_path)data.poster_path=en.poster_path;
  await fillDescription(data,existing,ar.overview,item,job);check(job);
  await saveContent(item.id,{...item.content,contentJSON:JSON.stringify(data),imdb_ratings:en.vote_average||0,year:parseInt(data.ReleaseDate)||0});saved(job,item);
  // Publish metadata first: slow/offline shares and cast pictures cannot delay its visibility.
  await Promise.all([
   (async()=>{if(!savePoster)return;try{check(job);const local=hasArtwork?await hasArtwork(item):false;check(job);if(local){posterReady(job,item);return;}if(!en.poster_path){job.warnings++;onArtworkEvent('لا توجد صورة متاحة في TMDB: '+item.name,'warning');return;}const result=await savePoster(item.id,en.poster_path);check(job);posterReady(job,item);job.posters++;if(result?.status==='failed'){job.warnings++;onArtworkEvent('الصورة محفوظة مؤقتاً؛ تعذر الحفظ داخل مجلد '+item.name,'warning');}else onArtworkEvent('تم حفظ صورة داخل مجلد: '+item.name,'success');}catch(error){if(error.code!=='CANCELLED'){job.warnings++;onArtworkEvent('تعذر حفظ صورة '+item.name+'؛ بقيت بيانات المحتوى محفوظة','warning');}}})(),
   (async()=>{if(!saveActors||keepCast)return;try{check(job);const result=await saveActors((en.credits?.cast||[]).slice(0,20),{signal:controllers.get(job.id)?.signal});check(job);onArtworkEvent('صور الممثلين في '+item.name+': '+result.saved+' جديدة، '+result.reused+' محفوظة سابقاً، '+result.failed+' تعذر',result.failed?'warning':'success');}catch(error){if(error.code!=='CANCELLED'){job.warnings++;onArtworkEvent('تعذر مزامنة صور الممثلين: '+item.name,'warning');}}})()
  ]);
  if(job.rebuildIcon&&titleTranslationFailed)onArtworkEvent('لم تُستبدل الأيقونة السابقة بسبب تعذر ترجمة الاسم: '+item.name,'warning');
  if(job.rebuildIcon&&!titleTranslationFailed&&rebuildIcon){check(job);const arabicIcon=job.preserveExisting?await hasArabicIcon(item):false;check(job);if(arabicIcon===true)onArtworkEvent('احتُفظ بالأيقونة العربية الموجودة: '+item.name,'success');else if(arabicIcon===null){job.warnings++;onArtworkEvent('تعذر تحديد لغة الأيقونة؛ احتُفظ بها ويمكن استبدالها بزر مزامنة العنصر اليدوي: '+item.name,'warning');}else{await rebuildIcon(item.id);onArtworkEvent('طُلب تحديث الأيقونة بالعربية بعد حفظ البيانات: '+item.name,'success');}}
  if(job.incomplete&&ensureIcon){check(job);await ensureIcon(item.id);job.iconsQueued++;onArtworkEvent('طُلب تجهيز الأيقونة الناقصة بعد حفظ البيانات: '+item.name,'success');}
 }
 async function run(job){
  job.status='running';job.startedAt=new Date().toISOString();controllers.set(job.id,new AbortController());
  if(job.incomplete){const selected=[];job.phase='اختيار أحدث 100 عنصر ينقصه البيانات أو الأيقونة';job.scanned=0;try{for(const id of job.ids){check(job);const item=items.get(id);if(!item||!supported(item))continue;job.scanned++;let needs=!alreadySynced(item);if(!needs)try{needs=!(await hasFolderIcon(item));}catch{job.warnings++;onEvent('تعذر فحص أيقونة: '+item.name,'warning');continue;}check(job);if(needs)selected.push(id);if(selected.length===100)break;}job.ids=selected;job.total=selected.length;job.phase='';}catch(e){controllers.delete(job.id);job.status=e.code==='CANCELLED'?'cancelled':'interrupted';job.message=e.code==='CANCELLED'?'أُوقف الاختيار':'تعذر اختيار العناصر';job.finishedAt=new Date().toISOString();return;}}
  onEvent('بدء مزامنة بيانات '+job.total+' عنصر، الأحدث أولاً، حتى '+workers+' عناصر بالتوازي','success');let cursor=0;
  async function worker(){while(cursor<job.ids.length&&!closed&&!job.cancelled&&job.status==='running'){
   const id=canonicalId(job.ids[cursor++]),item=items.get(id);job.activeItems.push({id,name:item?.name||id});job.currentItem=item?.name||id;onEvent('جارٍ جلب بيانات: '+(item?.name||id),'success');
   try{if(!item)throw fail('العنصر حذف',404);await sync(item,job);}
   catch(error){if(error.code!=='CANCELLED'){job.failed++;job.errors.push({id,name:item?.name,error:error.message,...(error.matches?.length?{matches:error.matches}:{})});if(job.errors.length>100)job.errors.shift();onEvent('تعذر جلب بيانات '+(item?.name||id)+': '+error.message,'warning');if([401,403,429,503].includes(error.status)){job.status='interrupted';job.message=error.message;controllers.get(job.id)?.abort();}}}
   finally{job.processed++;job.activeItems=job.activeItems.filter(entry=>entry.id!==id);}
  }}
  await Promise.all(Array.from({length:Math.min(workers,job.total)},worker));controllers.delete(job.id);delete job.retryAt;
  if(job.status==='running')job.status=job.cancelled||closed?'cancelled':job.failed||job.warnings?'partial':'completed';job.finishedAt=new Date().toISOString();job.currentItem='';
  onEvent('انتهاء مزامنة البيانات: '+job.completed+' محفوظ، '+job.skipped+' مزامن سابقاً، '+job.failed+' تعذر، من '+job.total+' — '+job.status,job.failed||job.warnings?'warning':'success');
 }
 async function pump(){if(running)return;running=true;try{while(queue.length&&!closed){const job=queue.shift();if(job.cancelled)continue;await run(job);}}finally{running=false;}}
 function enqueue(ids,{onlyMissing=false,automatic=false,rebuildIcon=false,replaceData=false,preserveExisting=false,incomplete=false,askChoice=false,selection}={}){
  if(automatic&&(!automaticEnabled||closed||!getKey()))return;if(closed)throw fail('الخدمة متوقفة',503);if(!getKey())throw fail('أدخل مفتاح TMDB في صفحة التحكم بالعناصر',422);
  if(!automatic&&(queue.length||jobs.some(job=>job.status==='running')))throw fail('انتظر اكتمال عملية جلب البيانات الحالية',409);
  const occupied=new Set(jobs.filter(job=>['running','queued'].includes(job.status)).flatMap(job=>job.ids).map(canonicalId));
  const unique=newestSharedFirst([...new Set(ids.map(canonicalId))].map(id=>items.get(id)).filter(item=>item&&supported(item)&&!occupied.has(canonicalId(item.id))&&(!onlyMissing||!alreadySynced(item)))).map(item=>item.id);
  if(!unique.length&&automatic)return;
  const waiting=automatic&&queue.find(job=>job.automatic&&!job.cancelled);if(waiting){waiting.ids=newestSharedFirst([...new Set([...waiting.ids,...unique].map(canonicalId))].map(id=>items.get(id)).filter(Boolean)).map(item=>item.id);waiting.total=waiting.ids.length;return;}
  if(!unique.length)throw fail(onlyMissing?'لا توجد عناصر غير مزامنة':'لا توجد عناصر أفلام أو مسلسلات مطابقة',404);
  if(rebuildIcon&&unique.length>200)throw fail('المزامنة الشاملة متاحة حتى 200 عنصر معروض في الطلب',400);
  const job={askChoice,selection,rebuildIcon,replaceData,preserveExisting,incomplete,id:crypto.randomUUID(),ids:unique,total:unique.length,processed:0,completed:0,iconsQueued:0,failed:0,skipped:0,posters:0,warnings:0,completedIds:[],posterReadyIds:[],activeItems:[],concurrency:workers,onlyMissing,automatic,errors:[],status:'queued',createdAt:new Date().toISOString()};jobs.push(job);while(jobs.length>20&&!['running','queued'].includes(jobs[0].status))jobs.shift();queue.push(job);onEvent('أضيفت مهمة مزامنة بيانات '+job.total+' عنصر إلى الخلفية','success');setImmediate(pump);return {body:{msg:'ok',jobId:job.id,total:job.total}};
 }
 function cancel(job){if(!job||!['queued','running'].includes(job.status))return;job.cancelled=true;controllers.get(job.id)?.abort();if(job.status==='queued'){job.status='cancelled';job.finishedAt=new Date().toISOString();}}
 const publicJobs=()=>jobs.map(({ids,...job})=>structuredClone(job));
 return {jobs:publicJobs,hasContent,enqueueMissing:ids=>enqueue(ids,{onlyMissing:true,automatic:true}),adminReads:new Set(['metadataStatus']),adminActions:new Set(['getContentAndSaveIt','getContentAndSaveItAll','startDownloadItemsData','refreshVisibleItems','prepareNewest100','cancelMetadata','setAutomaticMetadata','cancelAllMetadata','selectMetadataMatch']),async admin(action,args,body,method){if(action==='selectMetadataMatch'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);const source=jobs.find(job=>job.id===body.jobId),error=source?.errors.find(error=>error.id===body.itemId&&!error.resolved);const selection=error?.matches?.find(match=>match.id===Number(body.tmdbId)&&match.kind===body.kind);if(!selection)throw fail('انتهت صلاحية الاختيار؛ أعد فحص بيانات العنصر',409);const result=enqueue([body.itemId],{rebuildIcon:true,replaceData:true,selection:{id:selection.id,kind:selection.kind}});error.resolved=true;return result;}if(action==='metadataStatus')return {body:{jobs:publicJobs(),automaticEnabled}};if(action==='setAutomaticMetadata'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);return setAutomatic(body.enabled);}if(action==='cancelAllMetadata'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);jobs.forEach(cancel);return {body:{msg:'ok'}};}if(action==='cancelMetadata'){cancel(jobs.find(job=>job.id===args[0]));return {body:{msg:'ok'}};}if(action==='getContentAndSaveIt')return enqueue([args.at(-2)],{askChoice:true});if(action==='getContentAndSaveItAll'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);return enqueue(String(body.ids||'').split(','),{rebuildIcon:body.rebuildIcon===true,askChoice:String(body.ids||'').split(',').filter(Boolean).length===1});}if(action==='refreshVisibleItems'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);const ids=String(body.ids||'').split(',').filter(Boolean);if(ids.length>200)throw fail('الحد الأقصى 200 عنصر معروض',400);return enqueue(ids,{rebuildIcon:true,replaceData:true,preserveExisting:true});}if(action==='prepareNewest100'){if(method!=='POST')throw fail('طريقة الطلب غير صالحة',405);return enqueue([...getAllCandidateIds()],{incomplete:true});}if(action==='startDownloadItemsData')return enqueue([...getCandidateIds()],{onlyMissing:true});},idle:async()=>{while(queue.length||running)await new Promise(resolve=>setTimeout(resolve,20));},close:()=>{closed=true;jobs.forEach(cancel);queue.length=0;}};
};
module.exports.hasContent=hasContent;module.exports.addedAt=addedAt;module.exports.newestFirst=newestFirst;
function cleanTitle(name){return String(name||'').replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').replace(/[–—−]/g,'-').replace(/^\s*\d{1,3}[.)]\s*(?=\p{L})/u,'').replace(/\b(?:19\d{2}|20\d{2})\b/g,'').replace(/\bS\d{1,2}(?:E\d{1,3})?\b/gi,'').replace(/\b(?:480p|720p|1080p|2160p|4k|webrip|web[ ._-]?dl|bluray|brrip|dvdrip|x264|x265|hevc)\b.*$/i,'').replace(/[()._\[\]]/g,' ').replace(/\s+/g,' ').replace(/^[\s-]+|[\s-]+$/g,'');}
module.exports.cleanTitle=cleanTitle;

module.exports.supportsMetadata=supportsMetadata;
