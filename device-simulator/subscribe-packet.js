function subscribePacket(clientDevice,clientId){

    const topic_onboard_challenge=`devices/${clientId}/onboard/challenge`;
    clientDevice.subscribe(topic_onboard_challenge,{qos:1},(err)=>{
        if(err){
            console.log('Neuspesna pretplata na topic:',topic_onboard_challenge);
            return;
        }
        console.log('Uspesna pretplata na topic:',topic_onboard_challenge);
    });
}

module.exports=subscribePacket;