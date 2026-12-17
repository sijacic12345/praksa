const crypto=require('crypto');

function generateRandomCaracters(length){
    const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890';
    const bytes=crypto.randomBytes(length);
    let result='';

    for(let i=0;i<length;i++){
        result+=chars[bytes[i]%chars.length];
    }

    return result;
}

module.exports=generateRandomCaracters;