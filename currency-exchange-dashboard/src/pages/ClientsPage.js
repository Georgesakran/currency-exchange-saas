import { useEffect, useState } from "react"
import api from "../services/api"

const ClientsPage = () => {

const [clients,setClients] = useState([])
const [form,setForm] = useState({
idNumber:"",
clientType:"",
gender:"",
fullName:"",
city:"",
country:"",
phone:"",
mobile:""
})

const fetchClients = async ()=>{
try{
const res = await api.get("/clients")
setClients(res.data)
}catch(err){
console.error(err)
}
}

useEffect(()=>{
fetchClients()
},[])

const handleChange = (e)=>{
setForm({
...form,
[e.target.name]: e.target.value
})
}

const handleSubmit = async (e)=>{
e.preventDefault()

try{

await api.post("/clients", form)

fetchClients()

setForm({
idNumber:"",
clientType:"",
gender:"",
fullName:"",
city:"",
country:"",
phone:"",
mobile:""
})

}catch(err){
console.error(err)
}

}

const deleteClient = async (id)=>{
try{
await api.delete(`/clients/${id}`)
fetchClients()
}catch(err){
console.error(err)
}
}

return(

<div style={{padding:"40px"}}>

<h1>Clients</h1>

<h3>Add Client</h3>

<form onSubmit={handleSubmit} style={{marginBottom:"40px"}}>

<input name="idNumber" placeholder="ID Number" value={form.idNumber} onChange={handleChange} required/>

<input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required/>

<input name="clientType" placeholder="Client Type" value={form.clientType} onChange={handleChange} required/>

<input name="gender" placeholder="Gender" value={form.gender} onChange={handleChange}/>

<input name="city" placeholder="City" value={form.city} onChange={handleChange}/>

<input name="country" placeholder="Country" value={form.country} onChange={handleChange}/>

<input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange}/>

<input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange}/>

<button type="submit">Add Client</button>

</form>

<h3>Clients List</h3>

<table border="1" cellPadding="10">

<thead>

<tr>
<th>#</th>
<th>Name</th>
<th>ID</th>
<th>Type</th>
<th>Phone</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{clients.map((client)=>(
<tr key={client._id}>

<td>{client.serialNumber}</td>

<td>{client.fullName}</td>

<td>{client.idNumber}</td>

<td>{client.clientType}</td>

<td>{client.mobile}</td>

<td>
<button onClick={()=>deleteClient(client._id)}>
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

export default ClientsPage