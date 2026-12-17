function decodePublishPayload(payload) {
    
    let parsedPayload = null;
    if (payload) {
        const decodedPayload = Buffer.from(payload, 'base64').toString('utf8');
        parsedPayload = JSON.parse(decodedPayload);
    }

    return parsedPayload;
}

module.exports=decodePublishPayload;