//user.js
const mongoose = require("mongoose");
const schema = mongoose.Schema;

const plm = require("passport-local-mongoose");          // store as plm first
const passportlocalmongoose = plm.default || plm;      

const userschema = new schema({
    email: {
        type: String,
        required: true,
    },
});

userschema.plugin(passportlocalmongoose);

module.exports = mongoose.model("User" , userschema);