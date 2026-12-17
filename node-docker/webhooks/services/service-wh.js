const Device=require('../../models/Device');
const hashData=require('../../crypto/hash');
const decodePublishPayload=require('../../crypto/decode-publish-payload');
const generateRandomCharacters=require('../../crypto/generate-random');
const checkTime=require('../../crypto/check-time');
const verifySignature=require('../../crypto/verify-signature');
const {getClientBackend}=require('../../connect-broker/broker');
const publishChallenge=require('../../publish/publish-challenge');



async function authOnRegister(id,username,password){
    if(id===process.env.MQTT_BACKEND_CLIENT_ID){
        return {isBackend:true};
    }
    const checkedDevice=await Device.findOne({
        device_id:id,
        name:username,
        device_secret:hashData(password)
        //status:'PRE-REGISTERED'
    });
    if(!checkedDevice){
        return null;
    }
    return checkedDevice;
}


async function onRegister(id){
    if(id===process.env.MQTT_BACKEND_CLIENT_ID){
        return {isBackend:true};
    }
    const updatedDevice=await Device.findOneAndUpdate({
        device_id:id
    },
    {
        $set:{status:'ONBOARDING'}
    },
    {
        returnDocument:'after',
        runValidators:true
    });
    if(!updatedDevice){
        return null;
    }
    return updatedDevice;
}


async function onClientOffline(id){
    const updatedDevice=await Device.findOneAndUpdate({
        device_id:id
    },
    {
        $set:{status:'OFFLINE'}
    },
    {
        returnDocument:'after',
        runValidators:true
    });
    if(!updatedDevice){
        return null;
    }
    return updatedDevice;
}


async function onClientGone(id){
    const updatedDevice=await Device.findOneAndUpdate({
        device_id:id
    },
    {
        $set:{status:'DECOMMISSIONED'}
    },
    {
        returnDocument:'after',
        runValidators:true
    });
    if(!updatedDevice){
        return null;
    }
    return updatedDevice;
}


async function authOnPublish(id,topic,payload){
    if(id===process.env.MQTT_BACKEND_CLIENT_ID){
        return {isBackend:true};
    }

    if(topic===`devices/${id}/onboard`){
        const parsedPayload=decodePublishPayload(payload);
        const updatedDevice=await Device.findOneAndUpdate({
            device_id:id,
            onboarding_token:parsedPayload.onboarding_token,
            //status:'ONBOARDING'
        },
        {
            $set:{
                challenge:generateRandomCharacters(10),
                challengeExpiresAt:new Date(Date.now()+2*60*60*1000)
            }
        },
        {
            returnDocument:'after',
            runValidators:true
        });
        if(!updatedDevice){
            return null;
        }
        const tokenTime=checkTime(updatedDevice.tokenExpiresAt);
        if(!tokenTime){
            return null;
        }
        const client_backend=getClientBackend();
        publishChallenge(client_backend,id,{challenge:updatedDevice.challenge});
        return updatedDevice;
    }

    if(topic===`devices/${id}/onboard/challenge-response`){
        const parsedPayload=decodePublishPayload(payload);
        console.log("Payload:",parsedPayload.signature);
        const checkedDevice=await Device.findOne({
            device_id:id
        });
        if(!checkedDevice){
            return null;
        }
        const challengeTime=checkTime(checkedDevice.challengeExpiresAt);
        if(!challengeTime){
            return null;
        }
        const verifiedSignature=verifySignature(checkedDevice.challenge,checkedDevice.onboarding_token,parsedPayload.signature,checkedDevice.public_key);
        if(!verifiedSignature){
            return null;
        }
        const updatedDevice=await Device.findOneAndUpdate({
            device_id:id
        },
        {
            $set:{status:'ACTIVE'}
        },
        {
            returnDocument:'after',
            runValidators:true
        });
        return updatedDevice;
    }
}


async function authOnSubscribe(id,topics){
    const topicNames=Array.isArray(topics) ? topics.map((item)=>item?.topic).filter(Boolean) : [];
    const allowedTopics=[`devices/${id}/onboard/challenge`];
    const anyAllowedTopic=topicNames.every((topic)=>allowedTopics.includes(topic))
    if(anyAllowedTopic){
        const checkedDevice=await Device.findOne({
            device_id:id
        });
        if(!checkedDevice){
            return null;
        }
        return checkedDevice;
    }
}



module.exports={
    authOnRegister,
    onRegister,
    onClientOffline,
    onClientGone,
    authOnPublish,
    authOnSubscribe
}