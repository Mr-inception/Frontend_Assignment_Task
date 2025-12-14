import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Home from './pages/Home'

import { useContext } from 'react'
import { dataContext } from './context/UserContext'
import { Navigate } from 'react-router-dom'
import { useEffect } from 'react'
function App() {
  let { userData, loading } = useContext(dataContext)

  if (loading) {
    return <div className="text-white">Loading...</div>
  }

  return (
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route path="/home" element={userData ? <Home /> : <Navigate to="/login" />} />
      <Route path="/" element={userData ? <Navigate to="/home" /> : <Navigate to="/login" />} />
    </Routes>
  )
}

export default App
