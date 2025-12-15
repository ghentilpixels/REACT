import React, { useState } from 'react'


const Function = () => {
    const [count, setCount] = useState(0)
    const handleClick = () => {
        setCount(count + 1)
    }
  return (
    <>
     <h1 className="text-2xl font-bold">EXERCISE</h1>
      <h2 className="text-xl">Using functional Component</h2>
      <h1 className="text-3xl">{count}</h1>
      <button onClick={handleClick} className="bg-blue-500 text-white px-4 py-2 rounded">Increase</button>
    </>
  )
}

export default Function