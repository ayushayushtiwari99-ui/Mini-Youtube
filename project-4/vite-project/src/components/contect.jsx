import React, { useState } from 'react';
import img from '../assets/img.webp'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', details: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your request for custom line art has been sent.`);
    setFormData({ name: '', email: '', details: '' });
  };

  return (
    <section style={{ width: '100%', backgroundColor: '#f9f9f9', fontFamily: 'sans-serif', padding: '5rem 2rem' }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: '1200px', margin: '0 auto', alignItems: 'center', justifyContent: 'space-between', gap: '60px', flexWrap: 'wrap-reverse' }}>
        
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
          <img 
            src={img}
            alt="Artist Character" 
            style={{ width: '100%', maxWidth: '300px', height: 'auto', objectFit: 'contain' }} 
          />
        </div>

        <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '25px' }}>
          <div style={{ width: '100%' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#000000', margin: '0 0 10px 0' }}>
              Order Your Custom Art
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#444444', margin: '0', lineHeight: '1.6' }}>
              Kya aapko bhi apni website ya product ke liye aisa minimalist black & white cartoon character banwana hai? Details bharein, main aapse jald hi contact karunga!
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#222222' }}>Your Name</label>
              <input 
                type="text" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ padding: '12px', border: '1px solid #cccccc', borderRadius: '4px', fontSize: '1rem', outline: 'none' }} 
                placeholder="Apna naam likhein"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#222222' }}>Email Address</label>
              <input 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                style={{ padding: '12px', border: '1px solid #cccccc', borderRadius: '4px', fontSize: '1rem', outline: 'none' }} 
                placeholder="Apna email likhein"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <label style={{ fontSize: '0.95rem', fontWeight: '600', color: '#222222' }}>Art Details / Requirements</label>
              <textarea 
                rows="4" 
                required 
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                style={{ padding: '12px', border: '1px solid #cccccc', borderRadius: '4px', fontSize: '1rem', outline: 'none', resize: 'vertical', fontFamily: 'sans-serif' }} 
                placeholder="Aapko kis tarah ka character ya pointing art chahiye?"
              />
            </div>

            <button 
              type="submit" 
              style={{ backgroundColor: '#000000', color: '#ffffff', border: 'none', padding: '14px 24px', fontSize: '1rem', fontWeight: '600', borderRadius: '4px', cursor: 'pointer', transition: 'background-color 0.2s', marginTop: '10px' }}
            >
              Send Art Request
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
