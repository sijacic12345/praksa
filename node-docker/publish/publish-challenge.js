function publishChallengeToDevice(mqttClient,deviceId,payloadObj){
    const targetTopic=`devices/${deviceId}/onboard/challenge`;
    const payloadStr=JSON.stringify(payloadObj);

    mqttClient.publish(targetTopic,payloadStr,{qos:1},(err)=>{
        if(err){
            console.log(`Greska pri slanju na ${targetTopic}:`,err.message);
        }
        console.log(`Poruka poslata na temu ${targetTopic}`);
    });
}

module.exports=publishChallengeToDevice;