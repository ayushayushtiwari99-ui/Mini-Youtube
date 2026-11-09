import Card from './Card.jsx'
import './App.css'

function App() {
  
  return (
    <>
       <h1 style={{textAlign: 'center'}} >welcome to book store</h1>
       <p style={{textAlign: 'center'}} >basic understanding of props</p>
       <div style={{
         display: 'flex' ,
         overflowX: 'auto' ,
         overflowY: 'hidden' ,
         gap: '16px' ,
         padding: '10px' ,
         width: '100%' ,
         boxSizing: 'border-box',
       }}> 
         <Card book="math" price="45$"/>
         <Card book="physics" price="35$"/>
         <Card book="DSA" price="36$"/>
         <Card book="storys" price="45$"/>
         <Card book="CN" price="65$"/>
         <Card book="hindi" price="100$"/>
       </div>
    </>
  )
}

export default App
