import React, { useState } from 'react'
import { usernameRegex, emailRegex, passwordRegex } from '../utils/regex'
import { saveUser } from '../utils/auth'
import { useNavigate } from 'react-router-dom'


export default function Signup(){
const [form, setForm] = useState({name: '', email: '', password: ''})
const nav = useNavigate()


const handle = (e)=> setForm({...form, [e.target.name]: e.target.value})


const submit = (e)=>{
e.preventDefault()
if(!usernameRegex.test(form.name)) return alert('Name should be 3-25 letters and spaces only')
if(!emailRegex.test(form.email)) return alert('Invalid email')
if(!passwordRegex.test(form.password)) return alert('Password min 6 chars, 1 uppercase, 1 digit')


saveUser(form)
alert('Signup successful. Please login.')
nav('/login')
}


return (
<div className="container">
<div className="card">
<h2>Signup</h2>
<form onSubmit={submit}>
<div className="form-row">
<input name="name" className="input" placeholder="Full name" value={form.name} onChange={handle} />
</div>
<div className="form-row">
<input name="email" className="input" placeholder="Email" value={form.email} onChange={handle} />
</div>
<div className="form-row">
<input name="password" type="password" className="input" placeholder="Password" value={form.password} onChange={handle} />
</div>
<div className="form-row">
<button className="button" type="submit">Signup</button>
</div>
</form>
</div>
</div>
)
}