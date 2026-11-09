import { useState } from 'react'
import './App.css'

function App() {
  const [color,setcolor] = useState("white")
  return (
   <>
      <div className="main" style={{backgroundColor: color , width: '100%' , height: '100vh'}}>
         <div className="container">
          <div className="button-box">
            <button className="red" onClick={ () => setcolor("red") }>red</button>
            <button className="yellow" onClick={ () => setcolor("yellow") }>yellow</button>
            <button className="green" onClick={ () => setcolor("green") }>green</button>
            <button className="blue" onClick={ () => setcolor("blue") }>blue</button>
            <button className="orange" onClick={ () => setcolor("orange") }>orange</button> 
          </div>
         </div>
      </div>
   </>
  )
}

export default App
