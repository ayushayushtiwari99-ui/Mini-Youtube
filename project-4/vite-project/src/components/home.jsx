import React from 'react';
import img from '../assets/img.webp'
export default function Home() {
  return (
    <section style={{ width: '100%', minHeight: '80vh', backgroundColor: '#f9f9f9', fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: '1200px', margin: '0 auto', alignItems: 'center', justifyContent: 'space-between', gap: '50px', flexWrap: 'wrap-reverse' }}>
        
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
          <img 
            src={img} 
            alt="Cartoon Character" 
            style={{ width: '100%', maxWidth: '350px', height: 'auto', objectFit: 'contain' }} 
          />
        </div>

        <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '20px' }}>
          <h1 style={{ fontSize: '3rem', fontWeight: '800', color: '#1a1a1a', margin: '0', lineHeight: '1.2' }}>
            Welcome to Our Creative Space
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#666666', margin: '0', lineHeight: '1.6' }}>
            Discover minimalist designs, seamless user experiences, and clean layouts crafted just for your next big project.
          </p>
          <button 
            onClick={() => alert('Downloading file...')} 
            style={{ backgroundColor: '#000000', color: '#ffffff', border: 'none', padding: '14px 32px', fontSize: '1.05rem', fontWeight: '600', borderRadius: '6px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'background-color 0.2s' }}
          >
            Download Now
          </button>
        </div>

      </div>
    </section>
  );
}
