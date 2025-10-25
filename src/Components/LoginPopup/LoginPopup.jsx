import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets';


const LoginPopup = ({setShowLogin}) => {

  const[currState, setCurrState] = useState("Sign up");
  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img src={assets.cross_icon} onClick={()=> setShowLogin(false)}  alt="" />
        </div>
        <div className="login-popup-inputs">
          {
            currState === "Login" ? <>  </> : 
          <input type="text" placeholder='Your Name' required />
          }
          <input type="email" placeholder='Your email'  required/>
          <input type="password" placeholder='Password' required />
        </div>

        <button> {
          currState ==="Sign up" ? "Create Account" : "Login"
          }
          </button>

          <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By Continuing I agree with your Terms & Conditions.</p>
          </div>
          {
            currState === "Login" ? 
            <p>Create a new account? <span onClick={()=> setCurrState("Sign up")}> Click here</span> </p>
          :
            <p>Already have an account? <span onClick={()=> setCurrState("Login")}> Click here</span> </p>
          }
      </form>
    </div>
  )
}

export default LoginPopup