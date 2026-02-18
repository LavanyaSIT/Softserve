import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const App = () => {
  return (
    <div style={{ backgroundColor:'black', color:'white', fontWeight:'bold', minHeight:'100vh', padding:'20px' }}>
      <h1>SoftServeHub IT Company</h1>
      <Navbar />
      <Outlet />
    </div>
  );
}

export default App;
