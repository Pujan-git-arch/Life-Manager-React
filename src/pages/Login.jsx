import React, { useState } from 'react'
import { getUser, setLoggedIn } from '../utils/auth'
import { useNavigate } from 'react-router-dom'


export default function Login(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const nav = useNavigate()


const submit = (e)=>{
e.preventDefault()
const user = getUser()
if(!user) return alert('No user found. Please signup first.')
if(user.email === email && user.password === password){
setLoggedIn(true)
nav('/dashboard')
} else {
alert('Invalid credentials')
}
}


return (
<div className="container">
<div className="card">
<h2>Login</h2>
<form onSubmit={submit}>
<div className="form-row">
<input className="input" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
</div>
<div className="form-row">
<input type="password" className="input" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
</div>
<div className="form-row">
<button className="button" type="submit">Login</button>
</div>
</form>
</div>
</div>
)
}