import { PieChart, Pie, Tooltip } from "recharts"

export default function CurrencyChart({ transactions }) {

  const currencyCount = {}

  transactions.forEach(t => {
    const pair = `${t.currencyFrom}-${t.currencyTo}`

    currencyCount[pair] = (currencyCount[pair] || 0) + 1
  })

  const data = Object.keys(currencyCount).map(key => ({
    name: key,
    value: currencyCount[key]
  }))

  return (

    <PieChart width={400} height={300}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        outerRadius={100}
        fill="#82ca9d"
      />
      <Tooltip />
    </PieChart>

  )

}