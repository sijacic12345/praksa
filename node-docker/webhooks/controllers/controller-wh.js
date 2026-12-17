const service=require('../services/service-wh');


async function handleAuthOnRegister(req,res){
    try{
        const {client_id,username,password}=req.body;
        const authOnRegisterResult=await service.authOnRegister(client_id,username,password);
        if(!authOnRegisterResult){
            return res.status(200).json({
                result:{error:'cant authenticate due to bad credentials'}
            });
        }
        return res.status(200).json({
            result:'ok'
        });
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}


async function handleOnRegister(req,res){
    try{
        const {client_id}=req.body;
        const onRegisterResult=await service.onRegister(client_id);
        return res.status(200).json({});
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}


async function handleOnClientOffline(req,res){
    try{
        const {client_id}=req.body;
        const onClientOfflineResult=await service.onClientOffline(client_id);
        if(!onClientOfflineResult){
            return res.status(200).json({
                result:{error:'Device doesnt exist'}
            });
        }
        return res.status(200).json({
            result:'ok'
        });
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}


async function handleOnClientGone(req,res){
    try{
        const {client_id}=req.body;
        const onClientGoneResult=await service.onClientGone(client_id);
        if(!onClientGoneResult){
            return res.status(200).json({
                result:{error:'Device doesnt exist'}
            });
        }
        return res.status(200).json({
            result:'ok'
        });
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}


async function handleAuthOnPublish(req,res){
    try{
        const {client_id,topic,payload}=req.body;
        const authOnPublishResult=await service.authOnPublish(client_id,topic,payload);
        if(!authOnPublishResult){
            return res.status(200).json({
                result:{error:'cant publish to given topic'}
            });
        }
        return res.status(200).json({
            result:'ok'
        });
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}


async function handleAuthOnSubscribe(req,res){
    try{
        const {client_id,topics}=req.body;
        const authOnSubscribeResult=await service.authOnSubscribe(client_id,topics);
        if(!authOnSubscribeResult){
            return res.status(200).json({
                result:{error:'cant subscribe to given topics'}
            });
        }
        return res.status(200).json({
            result:'ok'
        });
    }
    catch(err){
        return res.status(200).json({
            result:{error:err.message}
        });
    }
}

module.exports={
    handleAuthOnRegister,
    handleOnRegister,
    handleOnClientOffline,
    handleOnClientGone,
    handleAuthOnPublish,
    handleAuthOnSubscribe
}