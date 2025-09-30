import React, { useState } from 'react';
import axios from 'axios'; 
import styles from "../style/SignUpStyle.module.css"; 
// import modalStyles from "../style/Modal.module.css"; // new modal css
import { useNavigate } from "react-router-dom";

export default function SignUp({ onClose, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); 
     if (!name || !email || !city || !address || !password) {
      alert("Please fill in all fields.");
      return;
    }

    try {
      const response = await axios.post(`/signUp`, {
        name,
        email,
        city, 
        address,
        password,
      });

      alert("User SignUp successful!");
      // navigate('/login');
      onClose(); 
    } catch (error) {
      alert(error.response?.data?.message || "User SignUp unsuccessful");
    }
  };

  // const handleNavigation = () => {
  //   navigate('/login');
  //   onClose();
  // };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>x</button>

        <form onSubmit={handleSubmit} className={styles.form}>
          <h2 className={styles.title}>Sign Up</h2>

          <input
            type="text"
            name="name"
            value={name}
            placeholder="Enter Name"
            onChange={(e) => setName(e.target.value)}
            className={styles.input}
            required
          />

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
            type="city"
            name="city"
            value={city}
            placeholder="City"
            onChange={(e) => setCity(e.target.value)}
            className={styles.input}
            required
          />

           <input
            type="address"
            name="address"
            value={address}
            placeholder="Address"
            onChange={(e) => setAddress(e.target.value)}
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

          <button type="submit" className={styles.button}>
            SIGN UP
          </button>

          <p className={styles.footerText}>
            Already have an account?{" "}
            <span className={styles.loginLink} onClick={onSwitchToLogin}>LOG IN</span>
          </p>
        </form>
      </div>
    </div>
  );
}


// import React, { useState } from 'react';
// import axios from 'axios'; 
// import styles from "../style/SignUpStyle.module.css";
// import { useNavigate } from "react-router-dom";

// export default function SignUp() {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault(); 

//     try {
//       const response = await axios.post("http://localhost:5000/signUp", {
//         name,
//         email,
//         password,
//       });

//       console.log(response.data);
//       alert("User SignUp successful!");
//       navigate('/login'); // ✅ redirect after successful signup
//     } catch (error) {
//       console.error(error.response?.data || error.message);
//       alert(error.response?.data?.message || "User SignUp unsuccessful");
//     }
//   };

//   const handleNavigation = () => {
//     navigate('/login');
//   };

//   return (
//     <div className={styles.signupContainer}>
//       <form onSubmit={handleSubmit} className={styles.form}>
//         <h2 className={styles.title}>Sign Up</h2>

//         <input
//           type="text"
//           name="name"
//           value={name}
//           placeholder="Enter Name"
//           onChange={(e) => setName(e.target.value)}
//           className={styles.input}
//         />

//         <input
//           type="email"
//           name="email"
//           value={email}
//           placeholder="Email address"
//           onChange={(e) => setEmail(e.target.value)}
//           className={styles.input}
//         />

//         <input
//           type="password"
//           name="password"
//           value={password}
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//           className={styles.input}
//         />

//         {/* ✅ Removed onClick navigation */}
//         <button type="submit" className={styles.button}>
//           SIGN UP
//         </button>

//         <p className={styles.footerText}>
//           Already have an account?{" "}
//           <span className={styles.loginLink} onClick={handleNavigation}>LOG IN</span>
//         </p>
//       </form>
//     </div>
//   );
// }