import React, { useState } from 'react';
import { Link,useNavigate} from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { handleError, handleSuccess } from '../utils'; // ✅ Update path as needed

export default function Signup() {
  const [signupInfo, setsignupInfo] = useState({
    name: '',
    email: '',
    password: ''
  });
const Navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setsignupInfo({ ...signupInfo, [name]: value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const { name, email, password } = signupInfo;

    if (!name || !email || !password) {
      return handleError('All fields are required');
    }

   try {
    const response = await fetch("http://localhost:8080/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupInfo),
    });

    const result = await response.json();

    if (!response.ok) {
      // Extract proper error message from backend (Joi validation)
      const errorMessage = result?.error || result?.message || "Signup failed";
      throw new Error(errorMessage);
    }

    handleSuccess("Signup successful!");
    setsignupInfo({ name: "", email: "", password: "" });

    setTimeout(() => {
      Navigate("/login");
    }, 1000);
  } catch (err) {
    handleError(err.message || "An error occurred during signup");
  }
};
  return (
    <div className="container">
      <h2>Signup</h2>

      <form onSubmit={handleSignup}>
        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <label htmlFor="name">Name</label>
          <input
            onChange={handleChange}
            type="text"
            name="name"
            id="name"
            placeholder="Enter your name"
            value={signupInfo.name}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <label htmlFor="email">Email</label>
          <input
            onChange={handleChange}
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            value={signupInfo.email}
            required
          />
        </div>

        <div className="form-group" style={{ marginBottom: "1rem" }}>
          <label htmlFor="password">Password</label>
          <input
            onChange={handleChange}
            type="password"
            name="password"
            id="password"
            placeholder="Enter your password"
            value={signupInfo.password}
            required
          />
        </div>

        <button type="submit" style={{ padding: "0.5rem 1rem" }}>Signup</button>
      </form>

      <p style={{ marginTop: "1rem" }}>
        Already have an account? <Link to="/login">Login</Link>
      </p>

      <ToastContainer />
    </div>
  );
}
