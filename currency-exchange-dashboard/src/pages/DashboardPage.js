import { useEffect, useState } from "react"
import api from "../services/api"

const DashboardPage = () => {

const [stats,setStats] = useState(null)

useEffect(()=>{

const fetchStats = async ()=>{

try{

const res = await api.get("/dashboard/stats")

setStats(res.data)

}catch(err){

console.error(err)

}

}

fetchStats()

},[])


if(!stats){
return <h2>Loading dashboard...</h2>
}

return (

<div style={{padding:"40px"}}>

<h1>Exchange Dashboard</h1>

<div style={{
display:"grid",
gridTemplateColumns:"repeat(4,1fr)",
gap:"20px",
marginTop:"30px"
}}>

<div style={cardStyle}>
<h3>Total Clients</h3>
<p>{stats.totalClients}</p>
</div>

<div style={cardStyle}>
<h3>Total Transactions</h3>
<p>{stats.totalTransactions}</p>
</div>

<div style={cardStyle}>
<h3>Total Profit</h3>
<p>{stats.totalProfit} ₪</p>
</div>

<div style={cardStyle}>
<h3>Transactions Today</h3>
<p>{stats.transactionsToday}</p>
</div>

</div>

</div>

)

}

const cardStyle = {
background:"#f4f4f4",
padding:"20px",
borderRadius:"10px",
textAlign:"center",
fontSize:"20px"
}

export default DashboardPage