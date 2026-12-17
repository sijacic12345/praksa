const path=require('path');
const loadConfig=require('./load-device-config');
const connectToBroker=require('./connect-to-broker');

const CONFIG_PATH=path.join(__dirname,'configs','config-device.json');
const deviceId=process.argv[2];
const deviceSecret=process.argv[3];

async function startSimulator() {
    connectToBroker(deviceId,deviceSecret);
}

startSimulator().catch((err)=>{
    console.error('Greska pri pokretanju simulatora:',err.message);
    process.exit(1);
});

