const mqtt=require('mqtt');

let client_backend=null;

function connectToBroker(){

    const brokerUrl=process.env.VERNEMQ_URL;

    client_backend=mqtt.connect(brokerUrl,{
        clientId:process.env.MQTT_BACKEND_CLIENT_ID,
        username:process.env.MQTT_BACKEND_USERNAME,
        password:process.env.MQTT_BACKEND_PASSWORD,
        reconnectPeriod:5000
    });

    client_backend.on('connect',(connack)=>{
        console.log('Server povezan na broker...');
    });

    client_backend.on('reconnect',()=>{
        console.log(`Ponovno povezivanje na ${brokerUrl}...`);
    });

    client_backend.on('error',(err)=>{
        console.log('MQTT greska',err.message);
    });

    client_backend.on('close',()=>{
        console.log('MQTT konekcija je zatvorena');
    });

    client_backend.on('offline',()=>{
        console.log('MQTT klijent je trenutno offline');
    });

    return client_backend;
}

function getClientBackend(){
    return client_backend;
}


module.exports={
    connectToBroker,
    getClientBackend
};