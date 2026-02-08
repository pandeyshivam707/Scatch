const mongoose = require('mongoose');

const ownerSchema = mongoose.Schema({
    ownername : {
        type : String,
        minLength : 3,
        trim : true,
    },
    email : String,
    password : String,
    products : {
        type : Array,
        default : []
    },
    picture : String,
    gstin : String,
});

module.exports = mongoose.model("owner", ownerSchema);