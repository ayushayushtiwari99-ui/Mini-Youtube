import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {
  const [data,setdata] = useState({})

  useEffect( () => {
axios.get("http://localhost:5000/data")
.then( (Response)=> {
  setdata(Response.data)
})
.catch( (error) => {
  console.log(error);
})
},[])

  return (
    <>
       <h1>ayush</h1>
       <h1>{data.age}</h1>
    </>
  )
}

export default App
