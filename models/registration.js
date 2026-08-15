const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    company : {
        type : String,
        required : true
    },
    position : {
        // default : "any",
        type : String,
        required : true
    },
    jobtype : {
        type : String,
        required : true
    },
    experience : String
});

const Registration = new mongoose.model("Registration", registrationSchema);
module.exports = Registration;