const mongoose = require('mongoose');

const MONGO_URL = process.env.MONGO_URL || 'mongodb://mongo:27017/backend';

//povezivanje mongoose sa bazom
const connectDB=async()=>{
    try{
        await mongoose.connect(MONGO_URL);
        console.log('MongoDB je uspesno povezan');
    }catch(err){
        console.error('Greska pri povezivanju na MongoDB',err.message);
    }
}

module.exports=connectDB;