import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
  } from "recharts"
  
  export default function ProfitChart({ transactions }) {
  
    const data = transactions.map(t => ({
      date: new Date(t.createdAt).toLocaleDateString(),
      profit: t.profit
    }))
  
    return (
  
      <LineChart width={600} height={300} data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="profit" stroke="#8884d8" />
      </LineChart>
  
    )
  }