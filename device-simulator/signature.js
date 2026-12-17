const crypto=require('crypto');

function signChallengeOnboardingToken(challenge,token,privateKey){
    const challenge_token=`${challenge}${token}`;
    const dataBuffer=Buffer.from(challenge_token,'utf8');
    const signature=crypto.sign(null,dataBuffer,privateKey);
    return signature.toString('base64');
}

module.exports=signChallengeOnboardingToken;
