import React from 'react'
import { Link } from 'react-router-dom'


export default function Home(){
return (
<div className="container">
<div className="card">
<h1>Welcome to LifeManager</h1>
{/* <p>A simple React frontend that includes authentication (frontend-only), a todo manager, an expense tracker, and handy API widgets.</p> */}
<p>Start by <Link to="/signup">creating an account</Link> or <Link to="/login">logging in</Link>.</p>
</div>


<div className="card">
<h3>Key features</h3>
<ul>
<li>Signup / Login (stored in localStorage)</li>
<li>Todo list with persistence</li>
<li>Expense tracker with category totals</li>
<li>API widgets (quotes, advice, weather)</li>
</ul>
</div>
</div>
)
}