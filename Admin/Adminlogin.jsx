import React, { useEffect, useState } from "react";
import '../Style/Adminlogin.css'
import loginImg from '../images/shop.jpg'
// import FormExample from './AdminSignup'
import data from '../Data/AdminData.json'
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import AdminHomePage from './AdminHomePage'

const Adminlogin = () => {

  // fetching using useEffect
  
  

  return (
    <div className="adminlogin">
      <div className="outer">
        <div className='img'>
          <img src={loginImg} alt="img" />
        </div>

        <form action="" className='form'>
          <label htmlFor="">
            Admin Username :
          </label>
          <input type="text" placeholder='  Enter email' value={username}
            onChange={(e) => { setUsername(e.target.value) }} required />
          <label htmlFor="">
            Admin Password :
          </label>
          <input type="text" placeholder='  Enter password' value={password}
            onChange={(e) => { setPassword(e.target.value) }} required />
          <button type="button" onClick={login} style={{ backgroundColor: "black", color: "white", margin: "10px" }}>Admin Login</button>
          <span>Click here to <Link to='/adminsignup'>Sign Up</Link></span>
        </form>
      </div>

    </div>
  )
}

export default Adminlogin;