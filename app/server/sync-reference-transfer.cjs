'use strict';
const fs=require('node:fs'),path=require('node:path'),{DatabaseSync}=require('node:sqlite');
module.exports=function({dir,db,roots,to,now}){
 const file=path.join(dir,to==='watcher'?'everything-index.sqlite':'filesystem-watch.sqlite');if(!fs.existsSync(file))return 0;
 const source=new DatabaseSync(file,{readOnly:true});let imported=0;
 try{for(const root of roots){if(db.prepare('SELECT ready FROM roots WHERE id=?').get(root.id)?.ready)continue;const state=source.prepare('SELECT * FROM roots WHERE id=?').get(root.id);if(!state?.ready)continue;
 const rows=source.prepare('SELECT * FROM files WHERE root=?').all(root.id);if(!rows.length)continue;
 const pending=new Set(source.prepare('SELECT relative FROM pending WHERE root=?').all(root.id).map(x=>x.relative.toLowerCase()));
 db.exec('BEGIN');try{
 if(to==='watcher'){
 db.prepare('INSERT OR IGNORE INTO roots(id,started) VALUES(?,?)').run(root.id,now);
 for(const row of rows)db.prepare('INSERT OR IGNORE INTO files VALUES(?,?,?,?,?,?,?)').run(root.id,row.name,row.name,0,0,row.seen||now,row.known&&!pending.has(row.name)?1:0);
 db.prepare('UPDATE roots SET ready=1,due=?,started=? WHERE id=?').run(now+86400000,rows.reduce((min,x)=>Math.min(min,x.seen||now),now),root.id);
 }else{
 db.prepare('INSERT OR IGNORE INTO roots(id) VALUES(?)').run(root.id);
 for(const row of rows)db.prepare('INSERT OR IGNORE INTO files VALUES(?,?,?,?,?)').run(root.id,row.name,'imported',row.known&&!pending.has(row.name)?1:0,row.seen||now);
 db.prepare('UPDATE roots SET ready=1,offset=0,due=? WHERE id=?').run(now,root.id);
 db.prepare('INSERT OR IGNORE INTO content_reference VALUES(?,?)').run(root.id,state.started||now);
 if(root.kind==='movies')db.prepare('INSERT OR IGNORE INTO movie_file_baselines VALUES(?)').run(root.id);
 }
 db.exec('COMMIT');imported++;
 }catch(e){db.exec('ROLLBACK');throw e;}
 }}finally{source.close();}return imported;
};
