'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process');
module.exports=function(base){
 let starting;
 const lock=path.join(base,'data/program-updates/lock.json');
 function session(){try{const s=JSON.parse(fs.readFileSync(lock));if(!Number.isInteger(s.pid)||s.pid<=0)return null;process.kill(s.pid,0);return s;}catch(e){if(e.code==='ENOENT'||e.code==='ESRCH')return null;throw e;}}
 async function ensure(){if(starting)return starting;starting=(async()=>{if(!session()){const child=spawn(process.execPath,[path.join(base,'server/program-updater.cjs'),'ui-headless',base],{cwd:base,detached:true,windowsHide:true,stdio:'ignore'});await new Promise((resolve,reject)=>{child.once('spawn',resolve);child.once('error',reject);});child.unref();}for(let n=0;n<100;n++){const s=session();if(s&&Number.isInteger(s.port)&&s.port>0&&s.port<=65535&&/^[a-f0-9]{64}$/.test(s.session||''))return s;await new Promise(r=>setTimeout(r,100));}throw Error('تعذر بدء خدمة التحديث؛ راجع مشغل الاستراحة');})();try{return await starting;}finally{starting=null;}}
 return async function(action){if(!['state','check','apply','recover','stop'].includes(action))throw Error('طلب تحديث غير صالح');const s=await ensure();const response=await fetch('http://127.0.0.1:'+s.port+'/api/'+action,{method:'POST',headers:{'Content-Type':'application/json','X-Update-Session':s.session},body:'{}',signal:AbortSignal.timeout(15000),redirect:'error'});const result=await response.json();if(!response.ok)throw Error(result.error||'تعذر تنفيذ التحديث');return result;};
};
