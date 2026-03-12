const Transaction = require("../models/Transaction")
const Client = require("../models/Client")

exports.getStats = async (req,res)=>{
try{

// Total transactions
const totalTransactions = await Transaction.countDocuments()

// Total profit
const totalProfitAggregate = await Transaction.aggregate([
  { $group: { _id: null, totalProfit: { $sum: "$profit" } } }
])
const totalProfit = totalProfitAggregate[0] ? totalProfitAggregate[0].totalProfit : 0

// Transactions today
const startOfDay = new Date()
startOfDay.setHours(0,0,0,0)

const transactionsToday = await Transaction.countDocuments({
  createdAt: { $gte: startOfDay }
})

// Total clients
const totalClients = await Client.countDocuments()

res.json({
  totalTransactions,
  totalProfit,
  transactionsToday,
  totalClients
})

}catch(err){
res.status(500).json({error:err.message})
}
}