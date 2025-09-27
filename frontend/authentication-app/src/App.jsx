import { Route, Routes,Navigate } from 'react-router-dom';
import './App.css';
import Signup from './pges/signup';
import  Home  from './pges/home';
import Login from './pges/login';
import 'react-toastify/ReactToastify.css'
// import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (

<div className = "app">
<Routes>
  <Route path='/' element ={<Navigate to="/login" />} />
  <Route path='/login' element ={<Login />} />
  <Route path='/signup' element ={<Signup />} />
  <Route path='/home' element ={<Home/>} />
</Routes>
</div>

  );
}

export default App;
