import React, { useState } from 'react';
import axios from 'axios'; 
import styles from "../style/SignUpStyle.module.css"; 
import { useNavigate } from "react-router-dom";

export default function Login({ onClose, onLoginSuccess, onSwitchToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate('/');
  }

  const handleSubmit = async (e) => {
    e.preventDefault(); 

      if ( !email || !password) {
        alert("Please fill in all fields.");
        return;
      }
    try {
      const response = await axios.post(`/login`, {
        email,
        password,
      });

      console.log(response.data);
      // alert("User Logged in successfully!");
      localStorage.setItem('token', response.data.token);
      if (onLoginSuccess) {
      onLoginSuccess(response.data.token);
    }
      navigate('/');
      onClose(); // close modal after successful login
    } catch (error) {
      console.log("Error while logging in. Server Error");
      alert("User Login unsuccessful");
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        {/* Close Button */}
        <button className={styles.closeButton} onClick={ () =>{ console.log("closing login"); onClose()}} >
          x
        </button>

        <form onSubmit={handleSubmit}>
          <h2 className={styles.title}>Login</h2>

          <input
            type="email"
            name="email"
            value={email}
            placeholder="Email address"
            onChange={(e) => setEmail(e.target.value)}
            className={styles.input}
            required
          />

          <input
            type="password"
            name="password"
            value={password}
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
            required
          />

          <button type="submit" className={styles.button} >
            LOGIN
          </button>
          <p className={styles.footerText}>
                      Don't have an account?{" "}
                      <span className={styles.loginLink} onClick={onSwitchToSignUp}>SIGN UP</span>
          </p>
        </form>
      </div>
    </div>
  );
}
