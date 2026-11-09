import { useState } from 'react'
import './App.css'

function App() {
  let [count,setcount] = useState(0)
  function increase(){
    setcount(count+1)
  }
  function dicrease(){
    setcount(count-1)
  }

  return (
    <>
      <div className="container">
        <h1>welcome</h1>
        <h3>your currnt count is {count}</h3>
        <div className="button-box">
          <button onClick={ () => increase()}>add value</button>
          <button onClick={ () => dicrease()}>remove value</button>
        </div>
      </div>
    </>
  )
}

export default App
