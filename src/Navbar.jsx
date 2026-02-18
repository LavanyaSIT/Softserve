import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      display:'flex',
      gap:'30px',
      margin:'20px 0',
      borderBottom: '1px solid #00ffff',
      paddingBottom: '10px'
    }}>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/consultation">Free Consultation</Link>
      <Link to="/form">Add Role</Link>
      <Link to="/roles">All Roles</Link>
    </nav>
  );
}

export default Navbar;
