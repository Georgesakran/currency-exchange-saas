const Transaction = require("../models/Transaction")

exports.createTransaction = async (req,res)=>{
try{

const {amount, rate} = req.body

const total = amount * rate

const transaction = await Transaction.create({
...req.body,
total,
createdBy:req.user.id
})

res.json(transaction)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.getTransactions = async (req,res)=>{
try{

const transactions = await Transaction
.find()
.populate("client","fullName serialNumber")
.sort({createdAt:-1})

res.json(transactions)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.getTransaction = async (req,res)=>{
try{

const transaction = await Transaction
.findById(req.params.id)
.populate("client")

res.json(transaction)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.deleteTransaction = async (req,res)=>{
try{

await Transaction.findByIdAndDelete(req.params.id)

res.json({message:"Transaction deleted"})

}catch(err){
res.status(500).json({error:err.message})
}
}