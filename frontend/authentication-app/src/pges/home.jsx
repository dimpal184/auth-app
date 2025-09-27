import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { handleError, handleSuccess } from '../utils';
import { ToastContainer } from 'react-toastify';

function Home() {
  const [loggedInUser, setLoggedInUser] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem('loggedInUser');
    setLoggedInUser(user || 'Guest');

    fetchproducts();
  }, []);

  const handleClick = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('User logged out');
    setTimeout(() => {
      navigate('/login');
    }, 1000);
  };

  const fetchproducts = async () => {
  try {
    console.log("Fetching products..."); //  Debug: is it being called?

    const token = localStorage.getItem('token');
    if (!token) {
      handleError('No token found. Please login again.');
      return;
    }
    
    const url = 'http://localhost:8080/products';
    const response = await fetch(url, {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (!response.ok) {
      handleError(`Error ${response.status}: ${response.statusText}`);
      return;
    }

    const result = await response.json();
    console.log("Fetched products: ", result); // ✅ Final output
  } catch (err) {
    handleError(err.message || 'Failed to fetch products.');
  }
};


  return (
    <div>
      <h1>Welcome, {loggedInUser}!</h1>
      <button onClick={handleClick}>Logout</button>
      <ToastContainer />
    </div>
  );
}

export default Home;
