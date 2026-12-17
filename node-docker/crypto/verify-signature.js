const crypto=require('crypto');

function verifySignature(challenge,token,signatureBase64,publicKey){
    const dataBuffer=Buffer.from(`${challenge}${token}`);
    const signatureBuffer=Buffer.from(signatureBase64,'base64');

    return crypto.verify(null,dataBuffer,publicKey,signatureBuffer);
}

module.exports=verifySignature;