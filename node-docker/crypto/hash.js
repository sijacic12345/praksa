const crypto=require('crypto');

function hashData(data){
    if (!data) {
        throw new Error('Greska: Podatak za hesiranje je prazan ili undefined!');
    }

    return crypto.createHash('sha256').update(data).digest('hex');
}

module.exports=hashData;