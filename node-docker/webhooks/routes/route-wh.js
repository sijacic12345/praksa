const express=require('express');
const router=express.Router();
const controller=require('../controllers/controller-wh');

router.post('/auth-on-register', controller.handleAuthOnRegister);
router.post('/on-register', controller.handleOnRegister);

router.post('/on-client-offline', controller.handleOnClientOffline);
router.post('/on-client-gone', controller.handleOnClientGone);

router.post('/auth-on-publish', controller.handleAuthOnPublish);
router.post('/auth-on-subscribe', controller.handleAuthOnSubscribe);

module.exports=router;