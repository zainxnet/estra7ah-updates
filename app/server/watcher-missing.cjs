'use strict';
const path=require('node:path');
module.exports=async function(root,relative,read){
 let missing=relative;
 for(let depth=0;missing&&depth<64;depth++){
  const parent=path.posix.dirname(missing),at=parent==='.'?'':parent;
  try{const rows=await read(root,at,{namesOnly:true});return !rows.some(e=>e.name.toLowerCase()===path.posix.basename(missing).toLowerCase());}
  catch(e){if(e.code!=='ENOENT'&&e.message!=='ENOENT')return false;}
  missing=at;
 }
 return false;
};
