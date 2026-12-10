'use strict';
const fs=require('node:fs'),path=require('node:path'),{DatabaseSync}=require('node:sqlite');
module.exports=function({dir,db,roots,to,now}){
 const file=path.join(dir,to==='watcher'?'everything-index.sqlite':'filesystem-watch.sqlite');if(!fs.existsSync(file))return 0;
 const source=new DatabaseSync(file,{readOnly:true});let imported=0;
 try{for(const root of roots){const targetReady=!!db.prepare('SELECT ready FROM roots WHERE id=?').get(root.id)?.ready;const state=source.prepare('SELECT * FROM roots WHERE id=?').get(root.id);if(!state?.ready)continue;
 const rows=source.prepare('SELECT * FROM files WHERE root=?').all(root.id);if(!rows.length)continue;
 const pending=new Set(source.prepare('SELECT relative FROM pending WHERE root=?').all(root.id).map(x=>x.relative.toLowerCase()));
 db.exec('BEGIN');try{
 if(to==='watcher'){
 db.prepare('INSERT OR IGNORE INTO roots(id,started) VALUES(?,?)').run(root.id,now);
 for(const row of rows){const known=row.known&&!pending.has(row.name)?1:0;
 db.prepare('INSERT INTO files VALUES(?,?,?,?,?,?,?) ON CONFLICT(root,name) DO UPDATE SET known=MAX(files.known,excluded.known)').run(root.id,row.name,row.name,0,0,row.seen||now,known);
 if(known){db.prepare('DELETE FROM pending WHERE root=? AND name=?').run(root.id,row.name);db.prepare('DELETE FROM candidate_checks WHERE root=? AND name=?').run(root.id,row.name);}}
 if(!targetReady)db.prepare('UPDATE roots SET ready=1,due=?,started=? WHERE id=?').run(now+86400000,rows.reduce((min,x)=>Math.min(min,x.seen||now),now),root.id);
 }else{
 db.prepare('INSERT OR IGNORE INTO roots(id) VALUES(?)').run(root.id);
 for(const row of rows){const known=row.known&&!pending.has(row.name)?1:0;
 db.prepare('INSERT INTO files VALUES(?,?,?,?,?) ON CONFLICT(root,name) DO UPDATE SET known=MAX(files.known,excluded.known)').run(root.id,row.name,'imported',known,row.seen||now);
 if(known){db.prepare('DELETE FROM pending_retries WHERE id IN (SELECT id FROM pending WHERE root=? AND lower(relative)=?)').run(root.id,row.name);db.prepare('DELETE FROM pending WHERE root=? AND lower(relative)=?').run(root.id,row.name);}}
 if(!targetReady){db.prepare('UPDATE roots SET ready=1,offset=0,due=? WHERE id=?').run(now+86400000,root.id);
 db.prepare('INSERT INTO recent_scan(root,since,full_due) VALUES(?,?,?) ON CONFLICT(root) DO UPDATE SET mode=\'\',started=0,full_due=excluded.full_due').run(root.id,state.started||now,now+86400000);}
 db.prepare('INSERT OR IGNORE INTO content_reference VALUES(?,?)').run(root.id,state.started||now);
 if(root.kind==='movies')db.prepare('INSERT OR IGNORE INTO movie_file_baselines VALUES(?)').run(root.id);
 }
 db.exec('COMMIT');imported++;
 }catch(e){db.exec('ROLLBACK');throw e;}
 }}finally{source.close();}return imported;
};
