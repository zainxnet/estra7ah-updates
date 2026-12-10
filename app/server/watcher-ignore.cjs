'use strict';
// Only known generated/support files are ignored; unfamiliar names may be folders.
module.exports=function(relative,action,known=false){
 const name=String(relative).replace(/\\/g,'/').split('/').pop();
 if(/^(?:desktop\.ini|thumbs\.db|folder\.(?:ico|jpg|png)|poster\.(?:jpg|png)|\.zain-trailer-.+\.tmp|إعلان - .+\.mp4)$/i.test(name))return true;
 return action==='Changed'&&known;
};
