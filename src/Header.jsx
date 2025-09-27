import React from 'react';
import { BrowserRouter, Link } from 'react-router-dom'; // If using React Router for navigation

function Header() {
  return (
    <header className="app-header">
      <BrowserRouter>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </BrowserRouter>
      <h1>My React App</h1>
    </header>
  );
}

export default Header;