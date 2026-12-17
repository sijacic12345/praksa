const express=require('express');
const router=express.Router();
const deviceController=require('../controllers/controller-ra');

//API RUTE

router.post('/', deviceController.postDevice);

router.get('/',deviceController.getAllDevices);
router.get('/:device_id', deviceController.getDeviceById);
router.get('/:device_id/security-log', deviceController.getDeviceSecurityLog);
router.get('/:device_id/data', deviceController.getDeviceData);


router.put('/:device_id/block', deviceController.putBlockedDevice);
router.put('/:device_id/unblock', deviceController.putUnblockedDevice);

router.delete('/:device_id', deviceController.deleteDevice);


module.exports=router;