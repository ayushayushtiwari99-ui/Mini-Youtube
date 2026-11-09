import React from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ width: '100%', backgroundColor: '#ffffff', borderBottom: '1px solid #e0e0e0', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', padding: '1rem 2rem' }}>
        
        <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1373c7', textDecoration: 'none' }}>
          Your Logo
        </Link>

        <nav style={{ display: 'flex', gap: '20px' }}>
          <NavLink to="/" style={({ isActive }) => ({ textDecoration: 'none', fontWeight: '500', fontSize: '1rem', color: isActive ? '#007bff' : '#555555' })}>
            Home
          </NavLink>
          <NavLink to="/about" style={({ isActive }) => ({ textDecoration: 'none', fontWeight: '500', fontSize: '1rem', color: isActive ? '#007bff' : '#555555' })}>
            About
          </NavLink>
          <NavLink to="/Github" style={({ isActive }) => ({ textDecoration: 'none', fontWeight: '500', fontSize: '1rem', color: isActive ? '#007bff' : '#555555' })}>
            github
          </NavLink>
          <NavLink to="/contact" style={({ isActive }) => ({ textDecoration: 'none', fontWeight: '500', fontSize: '1rem', color: isActive ? '#007bff' : '#555555' })}>
            Contact
          </NavLink>
        </nav>

        <Link to="/" style={{ backgroundColor: '#007bff', color: '#ffffff', border: 'none', padding: '8px 16px', fontSize: '0.95rem', fontWeight: '500', borderRadius: '4px', cursor: 'pointer', textDecoration: 'none', display: 'inline-block' }}>
          Login
        </Link>
      </div>
    </header>
  );
}
