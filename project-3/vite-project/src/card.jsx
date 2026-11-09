import React from "react"
function Card({book,price="50$"}) {
  return (
    
      <div style={{ width: '150px', height: '200px', backgroundColor: '#ffffff', borderRadius: '10px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px', textAlign: 'center', fontFamily: 'sans-serif', border: '1px solid #eaeaea', boxSizing: 'border-box' }}>
        <img 
          src="https://unsplash.com" 
          alt="Book" 
          style={{ width: '100%', height: '90px', objectFit: 'cover', borderRadius: '6px' ,backgroundColor: "yellow"}} 
        />
        <h4 style={{ fontSize: '14px', fontWeight: 'bold', margin: '5px 0 2px 0' }}>{book}</h4>
        <p style={{ fontSize: '12px', color: '#666666', margin: '0 0 5px 0' }}>this is a book</p>
        <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#000000', marginTop: 'auto' }}>{price}</div>
      </div>
    
  )
}

export default Card