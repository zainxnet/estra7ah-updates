'use strict';
function reason({ready,syncJobs=[],metadataJobs=[],isBusy,backupBusy,trailersBusy,iconsBusy,activeRequests=0,pendingRestore}){
 if(!ready)return 'انتظر اكتمال تشغيل الاستراحة';
 if(pendingRestore)return 'توجد استعادة قاعدة بيانات معلقة؛ أكملها قبل تحديث البرنامج';
 if(backupBusy||isBusy)return 'انتظر انتهاء النسخ الاحتياطي أو صيانة القاعدة';
 if(syncJobs.some(j=>['queued','running'].includes(j.status)))return 'بانتظار انتهاء مزامنة المحتوى';
 if(metadataJobs.some(j=>['queued','running'].includes(j.status)))return 'بانتظار انتهاء جلب بيانات المحتوى';
 if(trailersBusy)return 'بانتظار انتهاء تحميل الإعلان الحالي';
 if(iconsBusy)return 'بانتظار انتهاء تجهيز أيقونات المجلدات';
 if(activeRequests>0)return 'بانتظار اكتمال طلبات المستخدمين الجارية';
 return '';
}
module.exports=reason;
module.exports.drain=async function(snapshot,{timeoutMs=120000,now=Date.now,sleep=ms=>new Promise(r=>setTimeout(r,ms))}={}){
 const start=now();for(;;){const state=snapshot(),message=reason(state);if(!message)return;
 if(!state.ready||state.pendingRestore||now()-start>=timeoutMs)throw Error(message+'؛ لم يبدأ استبدال الملفات');
 await sleep(250);
 }
};
