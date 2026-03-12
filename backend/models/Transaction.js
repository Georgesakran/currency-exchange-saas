const mongoose = require("mongoose")

const transactionSchema = new mongoose.Schema({

client:{
type:mongoose.Schema.Types.ObjectId,
ref:"Client",
required:true
},

type:{
type:String,
enum:["BUY","SELL"],
required:true
},

currencyFrom:{
type:String,
required:true
},

currencyTo:{
type:String,
required:true
},

amount:{
type:Number,
required:true
},

rate:{
type:Number,
required:true
},

total:{
type:Number
},

profit:{
type:Number,
default:0
},

createdBy:{
type:mongoose.Schema.Types.ObjectId,
ref:"User"
}

},{timestamps:true})


module.exports = mongoose.model("Transaction", transactionSchema)