import { useEffect, useState } from "react"
import api from "../services/api"
import ProfitChart from "../components/ProfitChart"
import CurrencyChart from "../components/CurrencyChart"
import * as XLSX from "xlsx"

const TransactionsPage = () => {

const [transactions,setTransactions] = useState([])
const [clients,setClients] = useState([])
const [search, setSearch] = useState("")
const totalProfit = transactions.reduce((sum, t) => {
    return sum + (t.profit || 0)
  }, 0)
const avgProfit =
  transactions.length > 0
    ? totalProfit / transactions.length
    : 0

const today = new Date().toDateString()
const todayProfit = transactions
  .filter(t => new Date(t.createdAt).toDateString() === today)
  .reduce((sum, t) => sum + (t.profit || 0), 0)


const [form,setForm] = useState({
    client:"",
    type:"BUY",
    currencyFrom:"USD",
    currencyTo:"ILS",
    amount:"",
    rate:"",
    profit:""
})

const fetchTransactions = async ()=>{
    try{
        const res = await api.get("/transactions")
        setTransactions(res.data)
    }   
    catch(err){
        console.error(err)
    }
}

const fetchClients = async ()=>{
    try{
        const res = await api.get("/clients")
        setClients(res.data)
    }
    catch(err){
        console.error(err)
    }
}

useEffect(()=>{
    fetchTransactions()
    fetchClients()
},[])

const handleChange = (e)=>{
    setForm({
        ...form,
        [e.target.name]:e.target.value
    })
}

const handleSubmit = async (e)=>{
    e.preventDefault()

    try{
        await api.post("/transactions", form)
        fetchTransactions()
        setForm({
            client:"",
            type:"BUY",
            currencyFrom:"USD",
            currencyTo:"ILS",
            amount:"",
            rate:"",
            profit:""
        })

    }
    catch(err){
        console.error(err)
    }

}

const deleteTransaction = async (id)=>{
    try{
        await api.delete(`/transactions/${id}`)
        fetchTransactions()
    }
    catch(err){
        console.error(err)
    }
}

const filteredTransactions = transactions.filter((t) => {

    return (
      t.currencyFrom.toLowerCase().includes(search.toLowerCase()) ||
      t.currencyTo.toLowerCase().includes(search.toLowerCase())
    )
  
  })

  const exportToExcel = () => {

    const data = transactions.map(t => ({
      Date: new Date(t.createdAt).toLocaleDateString(),
      Client: t.client?.name || "",
      Pair: `${t.currencyFrom}-${t.currencyTo}`,
      Amount: t.amount,
      Rate: t.rate,
      Total: t.total,
      Profit: t.profit
    }))
  
    const worksheet = XLSX.utils.json_to_sheet(data)
  
    const workbook = XLSX.utils.book_new()
  
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions")
  
    XLSX.writeFile(workbook, "transactions.xlsx")
  
  }
return(

<div style={{padding:"40px"}}>

    <h1>Transactions</h1>

    <h3>Add Transaction</h3>

    <form onSubmit={handleSubmit} style={{marginBottom:"40px"}}>

        <select name="client" value={form.client} onChange={handleChange} required>

        <option value="">Select Client</option>

        {clients.map(client=>(
        <option key={client._id} value={client._id}>
        {client.serialNumber} - {client.fullName}
        </option>
        ))}

        </select>

        <select name="type" value={form.type} onChange={handleChange}>
        <option value="BUY">BUY</option>
        <option value="SELL">SELL</option>
        </select>

        <input
        name="currencyFrom"
        placeholder="Currency From"
        value={form.currencyFrom}
        onChange={handleChange}
        />

        <input
        name="currencyTo"
        placeholder="Currency To"
        value={form.currencyTo}
        onChange={handleChange}
        />

        <input
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        />

        <input
        name="rate"
        placeholder="Rate"
        value={form.rate}
        onChange={handleChange}
        />

        <input
        name="profit"
        placeholder="Profit"
        value={form.profit}
        onChange={handleChange}
        />

        <button type="submit">Add Transaction</button>

    </form>

    <div style={{display:"flex", gap:"20px", marginBottom:"20px"}}>
        <div>
            <h3>Total Profit</h3>
            <p>{totalProfit.toFixed(2)}</p>
        </div>
        <div>
            <h3>Today's Profit</h3>
            <p>{todayProfit.toFixed(2)}</p>
        </div>
        <div>
            <h3>Avg Profit</h3>
            <p>{avgProfit.toFixed(2)}</p>
        </div>
    </div>
    <ProfitChart transactions={transactions} />
    <CurrencyChart transactions={transactions} />
    <button onClick={exportToExcel}>
        Export to Excel
    </button>

    <h3>Transactions List</h3>
        <input
        type="text"
        placeholder="Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        />
        <table border="1" cellPadding="10">

        <thead>

        <tr>
        <th>Client</th>
        <th>Type</th>
        <th>From</th>
        <th>To</th>
        <th>Amount</th>
        <th>Total</th>
        <th>Profit</th>
        <th>Action</th>
        </tr>

        </thead>

        <tbody>

        {filteredTransactions.map(t=>(
        <tr key={t._id}>

        <td>{t.client?.fullName}</td>
        <td>{t.type}</td>
        <td>{t.currencyFrom}</td>
        <td>{t.currencyTo}</td>
        <td>{t.amount}</td>
        <td>{t.total}</td>
        <td>{t.profit}</td>

        <td>
        <button onClick={()=>deleteTransaction(t._id)}>
        Delete
        </button>
        </td>

        </tr>
        ))}

        </tbody>

        </table>

</div>

)

}

export default TransactionsPage