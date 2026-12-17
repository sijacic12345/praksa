const fs=require('fs/promises');
const path=require('path');

async function loadConfig(inputConfigFile=__dirname,deviceId,deviceSecret){
    let configPath;
    try{
        configPath=path.join(inputConfigFile,'configs','config-device.json');
        const rawContent=await fs.readFile(configPath,'utf8');
        const parsed=JSON.parse(rawContent);

        for(let i=0;i<parsed.devices.length;i++){
            
            const token=parsed.devices[i].onboarding_token;
            if(!token || typeof token!=='string' || token.trim()===''){
                throw new Error('U config-device.json fajlu nedostaje validan onboarding token');
            }

            if(deviceId===parsed.devices[i].device_id && deviceSecret===parsed.devices[i].device_secret){
                return {
                    device_id:parsed.devices[i].device_id,
                    device_secret:parsed.devices[i].device_secret,
                    device_name:parsed.devices[i].device_name,
                    broker_url:parsed.devices[i].broker_url,
                    onboarding_token:parsed.devices[i].onboarding_token
                };
            }
        }
        return null;
    }

    catch(err){
        if(err.code==='ENOENT'){
            throw new Error(`Konfiguracioni fajl nije pronadjen na putanji:${configPath}`);
        }
        if(err instanceof SyntaxError){
            throw new Error(`Neispravan JSON format u fajlu:${configPath}`);
        }
    }
}

module.exports=loadConfig;