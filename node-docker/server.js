const express = require('express');
const connectDB=require('./connect-db/db');
const {connectToBroker}=require('./connect-broker/broker');
const deviceRoutes=require('./rest-api/routes/route-ra');
const webhookRoutes=require('./webhooks/routes/route-wh');

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());

app.use('/api/devices',deviceRoutes);
app.use('/api/webhooks',webhookRoutes);

async function startServer(){
  try{
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server radi na portu ${PORT}`);
        connectToBroker();
    });
  }
  catch(err){
    console.log('Greska pri pokretanju na server/konektovanje na bazu');
  }
} 

startServer();

