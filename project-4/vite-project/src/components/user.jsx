import React from 'react'
import { useParams } from 'react-router-dom'
function User() {
    const {Userid} = useParams()
  return (
    <div style={{textAlign: 'center'}}>User:{Userid}</div>
  )
}

export default User