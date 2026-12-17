const Device=require('../../models/Device');
const hashData=require('../../crypto/hash');
const generateRandomCharacters=require('../../crypto/generate-random');

async function addDevice(payload){
    const newDevice=new Device({
        ...payload,
        device_secret:hashData(payload.device_secret),
        onboarding_token:generateRandomCharacters(10),
        tokenExpiresAt:new Date(Date.now()+2*60*60*1000)
    });
    const savedDevice=newDevice.save();
    console.log('Uredjaj uspesno registrovan');
    return savedDevice;
}

async function findAllDevice(){
    return Device.find();
}

async function findOneDeviceById(deviceId){
    return Device.findOne({
        device_id:deviceId
    });
}

async function findDeviceSecurityLog(deviceId){
    return Device.findOne({
        device_id:deviceId
    });
}

async function findDeviceData(deviceId){
    return Device.findOne({
        device_id:deviceId
    });
}

async function blockDevice(deviceId){
    const updatedDevice=await Device.findOneAndUpdate({
        device_id:deviceId
    },
    {
        $set:{'status':'BLOCKED'}
    },
    {
        returnDocument:'after',
        runValidators:true
    });
    return updatedDevice;
}

async function unblockDevice(deviceId){
    const updatedDevice=await Device.findOneAndUpdate({
        device_id:deviceId,
        status:'BLOCKED'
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

async function deleteDev(deviceId){
    const deletedDevice=await Device.findOneAndDelete({
        device_id:deviceId
    });
    return deletedDevice;
}

module.exports={
    addDevice,
    findAllDevice,
    findOneDeviceById,
    findDeviceSecurityLog,
    findDeviceData,
    blockDevice,
    unblockDevice,
    deleteDev
};