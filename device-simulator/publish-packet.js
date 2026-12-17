function publishPacketDevice(clientDevice,deviceId,token){
    const topic_onboard=`devices/${deviceId}/onboard`;
    const payload=JSON.stringify({
        device_id:deviceId,
        onboarding_token:token,
        version:"1.0.0",
        type:"onboarding",
        timestamp:new Date(Date.now())
    });
    clientDevice.publish(topic_onboard,payload,{qos:1,retain:false},(err)=>{
        if(err){
            console.log('Greska pri slanju PUBLISH poruke na temu:',topic_onboard);
            return;
        }
        console.log('Uspesno poslata poruka na temu:',topic_onboard);
    });
}


function publishPacketSignature(clientDevice,deviceId,signature){
    const topic_onboard_challenge_response=`devices/${deviceId}/onboard/challenge-response`;
    const payload=JSON.stringify({
        device_id:deviceId,
        signature:signature
    });
    clientDevice.publish(topic_onboard_challenge_response,payload,{qos:1,retain:false},(err)=>{
        if(err){
            console.log('Greska pri slanju PUBLISH poruke na temu:',topic_onboard_challenge_response);
            return;
        }
        console.log('Uspesno poslata poruka na temu:',topic_onboard_challenge_response);
    });
}

module.exports={
    publishPacketDevice,
    publishPacketSignature
};