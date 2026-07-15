import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'

const Github = () => {
  // const data = useLoaderData()
    const [data, setData] = useState([])

    useEffect(()=>{
        const getData = async () => {
          const res = await fetch('https://api.github.com/users/shahilp18')
          const result = await res.json();
          setData(result)
        }
        getData();
    },[])

  return (
    <div>
      <h1 className='text-center m-4 bg-gray-600 text-white p-4 text-3xl'>GitHub Followers: {data.followers}</h1>
      <img src={data.avatar_url} alt="GitHub avatar" width={300} />
    </div>
  )
}

export default Github

// export const githubLoader = async () => {
//   const res = await fetch ('https://api.github.com/users/shahilp18')
//   return res.json()
// }
