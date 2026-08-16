const mongoose = require("mongoose");

const Greenhouse_token_api_schema = new mongoose.Schema({
    company_boardToken : {
        type : [String],
        default : []
    }
});

const Greenhouse_Token_API = mongoose.model("Greenhouse_Token_API", Greenhouse_token_api_schema);
module.exports = Greenhouse_Token_API;