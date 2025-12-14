import React, { useState, useContext } from 'react'
import { Link } from 'react-router-dom'

import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

function Login() {

  let { serverUrl, getUserData, setUserData, userData } = useContext(dataContext)
  let navigate = useNavigate()
  let [email, setEmail] = useState("")
  let [password, setPassword] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(serverUrl + "/api/login", {
        email,
        password
      }, { withCredentials: true })
      setUserData(data.user)
      if (data.user) {
        navigate("/home")
      }
    } catch (error) {
      console.log(error.message)
      if (error.response) {
        console.log(error.response.data);
        navigate("/login")
      }
    }
  }

  return (
    <div className="w-full h-screen bg-black flex justify-center items-center">
      <div className="w-[90%] max-w-[500px] bg-[#141f1f] rounded-xl p-6 flex flex-col items-center gap-6">

        <h1 className="text-white text-xl font-semibold">Login</h1>

        <form className="w-full flex flex-col items-center gap-4" onSubmit={handleLogin}>



          <div className="w-[80%] flex flex-col gap-3">

            <input
              type="email"
              placeholder="Email"
              className="h-[45px] rounded-lg px-3 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="h-[45px] rounded-lg px-3 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>


          <button
            type="submit"
            className="w-[80%] h-[45px] bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition"
          >
            Log In
          </button>
          <p className='text-white'>Don't have an account? <Link to="/signup" className="text-green-600 font-semibold cursor-pointer">Sign Up</Link></p>

        </form>
      </div>
    </div>
  )
}

export default Login
