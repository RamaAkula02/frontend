import React, { useState } from 'react'
import axios from "axios";
import './Login.css'
import { useNavigate } from 'react-router-dom';

const Login = () => {

    const [username, setUsername] = useState();
    const [password, setPassword] = useState();

    const navigate = useNavigate();

    const login = () => {
      axios.post("http://localhost:5000/login", {
        username,
        password
      })
      .then(res => {
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      })
      .catch(() => alert("Invalid login"))
    }

    // const handleSubmit = (e) => {
    //     e.preventDefault();

    //     alert("Login Submit Successfully....");
    // };

    function goToRegister() {
        navigate("/Register")
    }

    function goToForgotpage() {
        navigate("/ForgotPage")
    }

    
  return (
    <div className='header'>
      <h1>LinkedIn Login Form</h1>
      <div className='formcss'>
         
         <label>Email</label>
        <input 
        type="username"
        name="username"
        value={username}
        placeholder="enter your email id"
        required
        onChange={(e) => setUsername(e.target.value)}
        />
        
        <label>Password</label>
        <input 
        type="password"
        name="password"
        value={password}
        placeholder="enter your password"
        required
        onChange={(e) => setPassword(e.target.value)}
        />

        <span className='btn'><button onClick={login}>Submit</button></span>
      </div>

        <div className='btn2'>
        <button onClick={goToForgotpage}>Forgot Password</button>
        </div>

    </div>
  )
}

export default Login
