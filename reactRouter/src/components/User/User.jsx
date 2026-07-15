import React from 'react'
import { useParams } from 'react-router-dom'

const User = () => {
    const {userid} = useParams();
  return (
    <div>
      <h1 className='bg-pink-600'>User : {userid}</h1>
    </div>
  )
}

export default User
