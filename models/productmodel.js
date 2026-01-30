const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    image : String,
    name: String,
    price : Number,
    discount : {
        type : Number, 
        default : 0
    },
    quantity : Number ,
    bgcolor : String,
    panelColor : String,
    textcolor : String,
});

module.exports = mongoose.model("user", productSchema);