import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Todos from './pages/Todos'
import Expenses from './pages/Expenses'
import ApiWidgets from './pages/ApiWidgets'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css';


export default function App(){
return (
<div className="app-root">
<Navbar />
<main className="container">
<Routes>
<Route path="/" element={<Home/>} />
<Route path="/login" element={<Login/>} />
<Route path="/signup" element={<Signup/>} />


<Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}>
{/* nested routes if you want */}
</Route>


<Route path="/todos" element={<ProtectedRoute><Todos/></ProtectedRoute>} />
<Route path="/expenses" element={<ProtectedRoute><Expenses/></ProtectedRoute>} />
<Route path="/widgets" element={<ProtectedRoute><ApiWidgets/></ProtectedRoute>} />


<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</main>
</div>
)
}