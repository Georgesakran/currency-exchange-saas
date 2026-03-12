require("dotenv").config()

const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const authMiddleware = require("./middleware/authMiddleware")
const authRoutes = require("./routes/authRoutes")
const clientRoutes = require("./routes/clientRoutes")
const transactionRoutes = require("./routes/transactionRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")

const app = express()

app.use(cors())
app.use(express.json())
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err))

app.get("/api/protected", authMiddleware, (req,res)=>{
    res.json({
    message:"Protected route accessed",
    user:req.user
    })
    })

app.get("/", (req,res)=>{
    res.send("API Running, HOOOOOME ROUTE")
})


app.use("/api/auth", authRoutes)
app.use("/api/clients", clientRoutes)
app.use("/api/transactions", transactionRoutes)
app.use("/api/dashboard", dashboardRoutes)


const PORT = process.env.PORT || 5000
app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})