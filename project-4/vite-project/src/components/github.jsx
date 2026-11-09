import React, { useState } from 'react'
import { useEffect } from 'react'

function Github() {
    const [data,setdata] = useState([])
      useEffect( () => {
      fetch('https://api.github.com/users/ayushayushtiwari99-ui')
      .then(response => response.json())
      .then(data => {
        console.log(data)
        setdata(data)
      })
      .catch(error => {
        console.log(error)
      })
    }, [])
  return (
    <div style={{textAlign: 'center'}}>Github followers : {data.followers}
    <img src={data.avatar_url} style={{width: '100px' , height: '100px'}} />
    </div>
  )
}

export default Github