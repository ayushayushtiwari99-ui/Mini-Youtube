import React from 'react';
import img from '../assets/img.webp'

export default function About() {
  return (
    <section style={{ width: '100%', backgroundColor: '#ffffff', fontFamily: 'sans-serif', padding: '5rem 2rem' }}>
      <div style={{ display: 'flex', width: '100%', maxWidth: '1200px', margin: '0 auto', alignItems: 'center', justifyContent: 'space-between', gap: '60px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: '1', minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '25px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#000000', margin: '0' }}>
            Meet Pointer Man
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#444444', margin: '0', lineHeight: '1.6' }}>
            Hamara minimalist line-art character jo bina bole sab kuch point out kar deta hai. Is black and white pointer character ki kuch khas visestaen (features) neeche di gayi hain:
          </p>

          <ul style={{ listStyle: 'none', padding: '0', margin: '0', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '1.05rem', color: '#222222' }}>
              <span style={{ fontWeight: 'bold', color: '#007bff' }}>✓</span> 
              <span><strong>Minimalist Design:</strong> Pure black lines aur clean curves se bana ek simple doodle jo distraction-free look deta hai.</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '1.05rem', color: '#222222' }}>
              <span style={{ fontWeight: 'bold', color: '#007bff' }}>✓</span> 
              <span><strong>Perfect Directing:</strong> Iska unique pointing action users ka dhyan seedhe important elements (jaise download aur signup buttons) par khinchta hai.</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '1.05rem', color: '#222222' }}>
              <span style={{ fontWeight: 'bold', color: '#007bff' }}>✓</span> 
              <span><strong>High Contrast Concept:</strong> White background par bold black line drawing hone ki wajah se yeh har device aur monitor par crystal clear dikhta hai.</span>
            </li>
          </ul>
        </div>

        <div style={{ flex: '1', minWidth: '300px', display: 'flex', justifyContent: 'center' }}>
          <img 
            src={img}
            alt="Black Pointer Character" 
            style={{ width: '100%', maxWidth: '280px', height: 'auto', objectFit: 'contain' }} 
          />
        </div>

      </div>
    </section>
  );
}
