import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { isLoggedIn, logout } from '../utils/auth'


export default function Navbar(){
const nav = useNavigate()
const handleLogout = ()=>{
logout()
nav('/login')
}


return (
<nav className="nav">
<div className="nav-inner">
<div className="brand">LifeManager</div>
<div className="nav-links">
<Link to="/">Home</Link>
{isLoggedIn() ? (
<>
<Link to="/dashboard">Dashboard</Link>
<Link to="/todos">Todos</Link>
<Link to="/expenses">Expenses</Link>
<Link to="/widgets">Widgets</Link>
<button className="button small-btn" onClick={handleLogout}>Logout</button>
</>
) : (
<>
<Link to="/login">Login</Link>
<Link to="/signup">Signup</Link>
</>
)}
</div>
</div>
</nav>
)
}