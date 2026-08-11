const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
    brand: {type:String, require: true, trim: true},
    model:{type:String, require: true,trim: true},
    year:{type:Number, require: true, min: 1886},
    price:{type:Number,require: true,min:0},

},{timestamps: true});

module.exports = mongoose.model("Car", carSchema);