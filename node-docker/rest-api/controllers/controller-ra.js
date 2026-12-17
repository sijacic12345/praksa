const deviceService=require('../services/service-ra');

async function postDevice(req,res){
    try{
        const device=await deviceService.addDevice(req.body);
        return res.status(200).json({
            code:'succes',
            message:'Successfully added device on database',
            token:device.onboarding_token
        })
    }
    catch(err){
        return res.status(500).json({
            code:'error',
            message:err.message
        });
    }
}

async function getAllDevices(req,res){
    try{
        const devices=await deviceService.findAllDevice();
        return res.status(200).json({
            code:'success',
            payload:devices
        });
    }
    catch(err){
        return res.status(500).json({
            code:'error',
            message:err.message
        });
    }
}

async function getDeviceById(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.findOneDeviceById(device_id);
        if(!device){
            return res.status(500).json({
                code:'error',
                message:'Device dosent exist'
            });
        }
        return res.status(200).json({
            code:'success',
            payload:device
        });
    }
    catch(err){
        return res.status(500).json({
            code:'error',
            message:err.message
        });
    }
}

async function getDeviceSecurityLog(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.findDeviceSecurityLog(device_id);
        if(!device){
            return res.status(500).json({
                code:'error',
                message:'Device dosent exist'
            });
        }
        return res.status(200).json({
            name:device.name
        })
    }
    catch{
        return res.status(500).json({
            code:'error',
            message:err.message
        })
    }
}

async function getDeviceData(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.findDeviceData(device_id);
        if(!device){
            return res.status(500).json({
                code:'error',
                message:'Device dosent exist'
            });
        }
        return res.status(200).json({
            code:'success',
            data:device.data
        });
    }
    catch(err){
        return res.status(500).json({
            code:'err',
            message:err.message
        });
    }
}

async function putBlockedDevice(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.blockDevice(device_id);
        if(!device){
            return res.status(404).json({
                code:'error',
                message:'Device cant be blocked'
            })
        }
        return res.status(200).json({
            code:'success',
            message:`${device.name} blocked`
        });
    }
    catch(err){
        console.log('error');
        return res.status(500).json({
            code:'err',
            message:err.message
        });
    }
}

async function putUnblockedDevice(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.unblockDevice(device_id);
        if(!device){
            return res.status(404).json({
                code:'error',
                message:'Device cant be unblocked'
            })
        }
        return res.status(200).json({
            code:'succes',
            message:`${device.name} unblocked`
        });
    }
    catch(err){
        return res.status(500).json({
            code:'error',
            message:err.message
        });
    }
}

async function deleteDevice(req,res){
    try{
        const {device_id}=req.params;
        const device=await deviceService.deleteDev(device_id);
        if(!device){
            return res.status(500).json({
                code:'error',
                message:'Device dosent exist'
            });
        }
        return res.status(200).json({
            code:'success',
            message:`${device.name} successfully deleted`
        });
    }
    catch(err){
        return res.status(500).json({
            code:'error',
            message:err.message
        })
    }
}

module.exports={
    postDevice,
    getAllDevices,
    getDeviceById,
    getDeviceSecurityLog,
    getDeviceData,
    putBlockedDevice,
    putUnblockedDevice,
    deleteDevice
}