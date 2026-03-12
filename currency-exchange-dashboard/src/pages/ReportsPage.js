import { useEffect, useState } from "react"
import api from "../services/api"

export default function Reports(){

const [transactions,setTransactions] = useState([])

useEffect(()=>{

api.get("/transactions")
.then(res=>{
setTransactions(res.data)
})

},[])

const totalProfit = transactions.reduce((sum,t)=> sum + (t.profit || 0),0)

const today = new Date().toDateString()

const todayProfit = transactions
.filter(t=> new Date(t.createdAt).toDateString() === today)
.reduce((sum,t)=> sum + (t.profit || 0),0)

return(

<div>

<h1>Reports</h1>

<div>

<h3>Total Profit</h3>
<p>{totalProfit}</p>

<h3>Today Profit</h3>
<p>{todayProfit}</p>

</div>

</div>

)

}