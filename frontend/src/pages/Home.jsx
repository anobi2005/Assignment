import React, { useState } from 'react'

const Home = () => {
    const [count,setCount]=useState(0);
  return (
    <div>
            <h1>Welcome to my Portfolio</h1>
            <p>I am a Computer Science Engineering Student</p>
            <button onClick={()=>{setCount(count+1)}}>
                clicked {count} times
            </button>
        </div>
  )
}

export default Home