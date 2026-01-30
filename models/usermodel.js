const mongoose = require('mongoose');

mongoose.connect('mogodb://127.0.0.1:27017/scatch');

const userSchema = mongoose.Schema({
    name : String,
    email : String,
    password : String,
    cart : {
        type : Array,
        default : []
    },
    isAdmin : Boolean,
    orders : {
        type : Array,
        default : []
    },
    contact : number,
    picture : db,
});

module.exports = mongoose.model("user", userSchema);