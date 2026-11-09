import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ width: '100%', backgroundColor: '#ffffff', borderTop: '1px solid #e0e0e0', fontFamily: 'sans-serif', marginTop: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 2rem', flexWrap: 'wrap', gap: '15px' }}>
        
        <div style={{ fontSize: '0.9rem', color: '#666666' }}>
          &copy; {new Date().getFullYear()} Your Company. All rights reserved.
        </div>

        <div style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ textDecoration: 'none', fontSize: '0.9rem', color: '#555555' }}>
            Privacy Policy
          </Link>
          <Link to="/" style={{ textDecoration: 'none', fontSize: '0.9rem', color: '#555555' }}>
            Terms of Service
          </Link>
          <Link to="/" style={{ textDecoration: 'none', fontSize: '0.9rem', color: '#555555' }}>
            Support
          </Link>
        </div>

      </div>
    </footer>
  );
}
