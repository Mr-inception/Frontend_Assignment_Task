import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { dataContext } from '../context/UserContext'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function SignUp() {

  let { serverUrl, setUserData, getUserData } = useContext(dataContext)
  let navigate = useNavigate()
  let [firstName, setFirstName] = useState("")
  let [lastName, setLastName] = useState("")
  let [userName, setUserName] = useState("")
  let [email, setEmail] = useState("")
  let [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = {
        firstName,
        lastName,
        userName,
        email,
        password
      };

      const { data } = await axios.post(serverUrl + "/api/signup", userData, { withCredentials: true })
      setUserData(data.user)
      if (data.user) {
        navigate("/home")
      }
    } catch (error) {
      console.log(error.message)
      if (error.response) {
        console.log(error.response.data);
        alert(error.response.data.message);
        navigate("/signup")
      }
    }
  }
  return (
    <div className="w-full h-screen bg-black flex justify-center items-center">
      <div className="w-[90%] max-w-[500px] bg-[#141f1f] rounded-xl p-6 flex flex-col items-center gap-6">

        <h1 className="text-white text-xl font-semibold">Sign Up</h1>

        <form className="w-full flex flex-col items-center gap-4" onSubmit={handleSubmit}>



          <div className="w-[80%] flex gap-3">
            <input
              type="text"
              placeholder="First name"
              className="w-1/2 h-[45px] rounded-lg px-3 outline-none"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Last name"
              className="w-1/2 h-[45px] rounded-lg px-3 outline-none"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>


          <div className="w-[80%] flex flex-col gap-3">
            <input
              type="text"
              placeholder="Username"
              className="h-[45px] rounded-lg px-3 outline-none"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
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
            Create Account
          </button>
          <p className='text-white cursor-pointer' onClick={() => navigate("/login")} >Already have an account? <Link to="/login" className="text-[#0ed3e1] cursor-pointer">Login</Link></p>


        </form>
      </div>
    </div>
  )
}

export default SignUp
