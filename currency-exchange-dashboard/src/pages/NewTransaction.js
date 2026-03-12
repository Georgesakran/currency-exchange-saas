import { useState, useEffect } from "react"
import api from "../services/api"
import axios from "axios"


export default function NewTransaction() {

  const [clients, setClients] = useState([])
  const [rates, setRates] = useState({})

  const [form, setForm] = useState({
    client: "",
    type: "BUY",
    currencyFrom: "",
    currencyTo: "",
    amount: "",
    rate: "",
    marketRate: "",
    total: "",
    profit: ""
  })

  useEffect(() => {
     api.get("/clients")
      .then(res => setClients(res.data))
  }, [])
  useEffect(() => {
    axios.get("https://open.er-api.com/v6/latest/USD")
      .then(res => {
        setRates(res.data.rates)
      })
  
  }, [])

  const handleChange = (e) => {

    const { name, value } = e.target


    const updatedForm = {
      ...form,
      [name]: value
    }
    if (name === "currencyTo") {

        const marketRate = rates[value]
      
        if (marketRate) {
          updatedForm.marketRate = marketRate
        }
      
    }
  
    const amount = name === "amount" ? value : form.amount
    const rate = name === "rate" ? value : form.rate
    const marketRate = name === "marketRate" ? value : form.marketRate
  
    if (amount && rate) {
      updatedForm.total = amount * rate
    }
  
    if (amount && rate && marketRate) {
      updatedForm.profit = (rate - marketRate) * amount
    }
  
    setForm(updatedForm)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post("/transactions", form)
    alert("Transaction created")
  }

  return (
    <div>

      <h2>New Transaction</h2>

      <form onSubmit={handleSubmit}>

        <select name="client" onChange={handleChange} required>
          <option value="">Select Client</option>

          {clients.map(c => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}

        </select>

        <select name="type" onChange={handleChange}>
          <option value="BUY">BUY</option>
          <option value="SELL">SELL</option>
        </select>

        <select name="currencyFrom" onChange={handleChange}>
            <option value="">Select Currency</option>
            <option value="USD">USD</option>
        </select>



        <select name="currencyTo" onChange={handleChange}>
            <option value="">Select Currency</option>
            <option value="ILS">ILS</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
            <option value="USD">USD</option>
        </select>

        <input
          name="amount"
          placeholder="Amount"
          onChange={handleChange}
        />
        <input
        name="marketRate"
        value={form.marketRate}
        readOnly
        />

        <input
          name="rate"
          placeholder="Rate"
          onChange={handleChange}
        />

        <input
        name="total"
        value={form.total}
        readOnly
        />

        <input
        name="profit"
        value={form.profit}
        readOnly
        />

        <button type="submit">
          Create Transaction
        </button>

      </form>

    </div>
  )
}