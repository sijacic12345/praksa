function decodePayload(payload){
    const rawPayload=payload.toString('utf8');
    const parsedPayload=JSON.parse(rawPayload);
    return parsedPayload;
}

module.exports=decodePayload;