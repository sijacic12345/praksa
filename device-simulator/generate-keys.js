const crypto=require('crypto');
const path=require('path');
const fs=require('fs');

function generateKeys(outputFilePublicKey=__dirname,outputFilePrivateKey=__dirname){
    let {publicKey,privateKey}=crypto.generateKeyPairSync('ed25519',{
        publicKeyEncoding:{type:'spki',format:'pem'},
        privateKeyEncoding:{type:'pkcs8',format:'pem'}
    });

    const publicKeyPath=path.join(outputFilePublicKey,'device-public-key.pem');
    const privateKeyPath=path.join(outputFilePrivateKey,'device-private-key.pem');

    fs.writeFileSync(publicKeyPath,publicKey,{encoding:'utf8',mode:0o600});
    fs.writeFileSync(privateKeyPath,privateKey,{encoding:'utf8',mode:0o644});

    return {publicKey,privateKey};
}

module.exports=generateKeys;