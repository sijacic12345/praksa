const mqtt=require('mqtt');
loadConfig=require('./load-device-config');
const publishPacketToBackend=require('./publish-packet');
const subscribePacketToBackend=require('./subscribe-packet');
const decodePayload=require('./decode-payload');
const generateKeys=require('./generate-keys');
const signature=require('./signature');

let reconnectTimer = null;

function scheduleReconnect(client_device,delay=5000){
    if (reconnectTimer) return;
    reconnectTimer=setTimeout(() => {
      reconnectTimer = null;
      if (!client_device.connected) {
        console.log(`Pokusavam ponovo da se povezem ...`);
        client_device.reconnect();
      }
    },delay);
}

async function connectToBroker(deviceId,deviceSecret){
    let device=await loadConfig(undefined,deviceId,deviceSecret);

    if (!device || !device.device_id) {
        console.log(`Nije moguce povezati uredjaj ${deviceId}`);
        process.exit(1);
    }
    else{
        console.log('Uredjaj:',device);
    }

    const {publicKey,privateKey}=generateKeys();
    
    const client_device=mqtt.connect(device.broker_url,{
        clientId:device.device_id,
        username:device.device_name,
        password:device.device_secret,
        clean:true,
        reconnectPeriod:5000
    });

    client_device.on('connect',async(connack)=>{
        if (reconnectTimer) {
            clearTimeout(reconnectTimer);
            reconnectTimer = null;
        }
        try{
            const freshLoadDevice=await loadConfig(undefined,deviceId,deviceSecret);
            console.log(freshLoadDevice);
            if(freshLoadDevice){
                device=freshLoadDevice;
            } 
        }
        catch(err){
            console.error('Greska pri ponovnom ucitavanju konfiguracije nakon konekcije:',err.message);
        }
        console.log(`Povezan na VerneMQ ${device.broker_url} kao ${device.device_id}`);
        subscribePacketToBackend(client_device,deviceId);
        publishPacketToBackend.publishPacketDevice(client_device,deviceId,device.onboarding_token);
    });

    client_device.on('reconnect',()=>{
        console.log(`Ponovno povezivanje na ${device.broker_url}...`);
    });

    client_device.on('error',(err)=>{
        console.log('MQTT greska',err.message);
        if (err.message.includes('Not authorized')) {
            scheduleReconnect(client_device,5000);
        }
    });

    client_device.on('close',()=>{
        console.log('MQTT konekcija je zatvorena');
        scheduleReconnect(client_device,5000);
    });

    client_device.on('offline',()=>{
        console.log('MQTT klijent je trenutno offline');
    });

    client_device.on('message',(topic,payload)=>{
        const parsedPayload=decodePayload(payload);
        console.log(parsedPayload);
        const sign=signature(parsedPayload.challenge,device.onboarding_token,privateKey);
        publishPacketToBackend.publishPacketSignature(client_device,deviceId,sign);
    });

    return client_device;
}

module.exports=connectToBroker;