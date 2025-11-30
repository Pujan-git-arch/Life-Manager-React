import React from 'react'
import { Link } from 'react-router-dom'


export default function Dashboard(){
return (
<div className="container">
<div className="card">
<h2>Dashboard</h2>
<p>Welcome to your dashboard. Use the links below to manage your tasks and expenses, and to view small API widgets.</p>
<div className="flex space-between" style={{gap:12, flexWrap:'wrap'}}>
<Link to="/todos" className="card" style={{minWidth:220}}>Manage Todos</Link>
<Link to="/expenses" className="card" style={{minWidth:220}}>Track Expenses</Link>
<Link to="/widgets" className="card" style={{minWidth:220}}>API Widgets</Link>
</div>
</div>
</div>
)
}