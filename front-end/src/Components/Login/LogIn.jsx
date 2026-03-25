// LogIn.jsx
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import "./LogIn.css"
import ErrorAlert from '../Alert/ErrorAlert';
import axios from 'axios';
function LogIn() {
  const navigate = useNavigate()
   const [form, setForm] = useState({
    email: "",
    password: ""
  });
  const [message, setMessage] = useState("");
  const [success , setSuccess] = useState("")
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  };

 const handleSubmit = async (e) => {
    e.preventDefault()
      const res = await axios.post('http://localhost/Asya-App/back-end/logIn.php',form);
      if(res.data.success){
        setMessage(res.data.message)
        setSuccess(res.data.success)
        if(res.data.client.role === "user"){
          localStorage.setItem("client", JSON.stringify(res.data.client));
          navigate(`/client`)
        }else{
          localStorage.setItem("admin", JSON.stringify(res.data.client));
          navigate('/admin/Profile')
        }
      }
      else{
        setMessage(res.data.message)
        setSuccess(res.data.success)
      }
      console.log(message,success)
  }




  return (
    <div className="login-container">

      <div className="login-card">
        {/* Logo Section */}
        <div className="login-left">
          <img
            src="https://i.pinimg.com/1200x/51/b5/b2/51b5b2bfa3c86f9c82d6503ee62fc096.jpg"
            alt="logo"
          />
        </div>

        {/* Form Section */}
        <div className="login-right">
          <form onSubmit={handleSubmit}>
            {success === false 
                    ?  <ErrorAlert msg={message}/>
                    : null
                  }
            <h2>Log In</h2>

            <input
              type="text"
              placeholder="Email"
              name='email'  onChange={handleChange}
            />

            <input
              type="password"
              placeholder="Password"
              name='password' onChange={handleChange}
            />

            <button type="submit">Log In</button>
            <div className="register-link">
                <Link to="/register">Créer un Compte</Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  )
}

export default LogIn