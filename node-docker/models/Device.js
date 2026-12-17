const mongoose=require('mongoose');

// Definisemo Mongoose semu i model za uredjaje (Device)
const deviceSchema = new mongoose.Schema({
    device_id: { type: String, required: true },
    device_secret: { type: String, required: true},
    name: { type: String, required: true },
    public_key: { type: String, required: true },
    status: {type: String, required: false, enum: ['PRE-REGISTERED','ONBOARDING','ACTIVE','OFFLINE','BLOCKED','DECOMMISSIONED'], default: 'PRE-REGISTERED'},
    onboarding_token: {type: String, required:false},
    challenge: {type: String, required: false, default: ''},
    data: {type: mongoose.Schema.Types.Mixed, required: false, default: ''},
    tokenExpiresAt: {type: Date, required: false},
    challengeExpiresAt: {type: Date, required: false}
  },
  {
    timestamps:true
  });

module.exports = mongoose.model('Device', deviceSchema);