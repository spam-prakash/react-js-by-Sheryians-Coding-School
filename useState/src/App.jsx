import React, { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  const onDecClick = () => {
    setCount(count - 1)
  }
  const onAddClick = () => {
    setCount(count + 1)
  }

  return (
    <div className='flex flex-col justify-center items-center m-10'>
      <h1 className='bg-gray-300 py-20 px-40 text-[120px] font-bold'>{count} </h1>
      <div>
        <button onClick={onDecClick} className='bg-red-800 text-white py-10 px-20 m-10 rounded-full'>Decrease</button>
        <button onClick={onAddClick} className='bg-green-800 text-white py-10 px-20 m-10 rounded-full'>Increase</button>
      </div>
    </div>
  )
}

export default App
