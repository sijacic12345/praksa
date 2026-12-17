function checkTime(expiredTime){
    const period1=Date.now();
    const period2=new Date(expiredTime).getTime();

    if(period1<period2){
        return true;
    }

    return false;
}

module.exports=checkTime;