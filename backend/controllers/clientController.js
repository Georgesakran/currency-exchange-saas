const Client = require("../models/Client")

exports.createClient = async (req,res)=>{
try{

const client = await Client.create({
...req.body,
createdBy:req.user.id
})

res.json(client)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.getClients = async (req,res)=>{
try{

const clients = await Client.find().sort({serialNumber:1})

res.json(clients)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.getClient = async (req,res)=>{
try{

const client = await Client.findById(req.params.id)

res.json(client)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.updateClient = async (req,res)=>{
try{

const client = await Client.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
)

res.json(client)

}catch(err){
res.status(500).json({error:err.message})
}
}


exports.deleteClient = async (req,res)=>{
try{

await Client.findByIdAndDelete(req.params.id)

res.json({message:"Client deleted"})

}catch(err){
res.status(500).json({error:err.message})
}
}