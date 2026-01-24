

import React, { useState } from 'react'
import './Register.css'
import { useNavigate } from 'react-router-dom';

const Register = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        username:"",
        email:"",
        password:"",
        conpassword:"",
        number:""
    });

    const [errors, setErrors] = useState({});

    function validate() {
        let err = {}

        if(!user.username.trim())
            err.username = "Username is required";

        if(!user.email.includes("@"))
            err.email = "Invalid email";

        if(user.password.length < 6)
            err.password = "Minimum 6 Characters";

        if(user.password !== user.conpassword)
            err.conpassword = "Password dose not match"

        if(user.number.length < 10)
            err.number = "10 numbers required";

        setErrors(err);

        return Object.keys(err).length === 0;
    }

    const hadlesubmit = (e) => {
        e.preventDefault();

        if(validate())
        alert("Registration successfully....")
    }

    const handleInput = (e) => {
        setUser({...user, [e.target.name]: e.target.value});
    }

  return (
    <div className='header'>
      <h1>LinkedIn RegisterForm</h1>
      <form onSubmit={hadlesubmit} className='formdata'>
        <label>Name</label>
        <input
        type='username'
        placeholder='enter your name'
        name='username'
        onChange={handleInput}
        />
        {errors.username && <p>{errors.username}</p>}

        <label>Email</label>
        <input
        type='email'
        name='email'
        placeholder='enter your email'
        onChange={handleInput}
        />
        {errors.email && <p>{errors.email}</p>}

        <label>Password</label>
        <input
        type='password'
        name='password'
        placeholder='enter you password'
        onChange={handleInput}
        />
        {errors.password && <p>{errors.password}</p>}

        <label>Confirm Password</label>
        <input
        type='password'
        name='conpassword'
        placeholder='enter you confirmpassword'
        onChange={handleInput}
        />
        {errors.conpassword && <p>{errors.conpassword}</p>}

        <label>Number</label>
        <input
        type='text'
        name='number'
        placeholder='enter you number'
        onChange={handleInput}
        />
        {errors.number && <p>{errors.number}</p>}

        <div className='btnl'>
        <button type="submit" >SingUp</button>
        </div>
      </form>
      <div className='gohome'><button onClick={() => navigate(-1)}>Go To Home</button></div>
    </div>
  )
}

export default Register
