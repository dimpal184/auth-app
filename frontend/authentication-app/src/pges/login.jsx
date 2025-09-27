import React, { useState } from 'react';
import { Link,useNavigate} from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { handleError, handleSuccess } from '../utils'; // ✅ Update path as needed

export default function Login() {
  const [loginInfo, setloginInfo] = useState({
    // name: '',
    email: '',
    password: ''
  });
const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setloginInfo({ ...loginInfo, [name]: value });
  };

  const handlelogin= async (e) => {
    e.preventDefault();
    const {  email, password } = loginInfo;

    if ( !email || !password) {
      return handleError('All fields are required');
    }

   try {
    const response = await fetch("http://localhost:8080/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginInfo),
    });

    const result = await response.json();
    const { jwtToken,name}=result;
    localStorage.setItem('token',jwtToken)
    localStorage.setItem('loggedInUser', name);


    if (!response.ok) {
      // Extract proper error message from backend (Joi validation)
      const errorMessage = result?.error || result?.message || "login failed";
      throw new Error(errorMessage);
    }

    handleSuccess("login successful!");
    setloginInfo({ email: "", password: "" });

    setTimeout(() => {
      navigate("/home");
    }, 1000);
  } catch (err) {
    handleError(err.message || "An error occurred during signup");
  }
};
  return (
    <div className="container">
      <h2>Login</h2>

      <form onSubmit={handlelogin}>
       

        <div className="form-group" >
          <label htmlFor="email">Email</label>
          <input
            onChange={handleChange}
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            value={loginInfo.email}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={handleChange}
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            value={loginInfo.password}
            required
          />
        </div>

        <button type="submit" >Login</button>
      </form>

      <p >
      don't have an account? <Link to="/Signup">Signup</Link>
      </p>

      <ToastContainer />
    </div>
  );
}
