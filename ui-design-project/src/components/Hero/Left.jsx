import React from 'react'
import { MoveUpRight } from 'lucide-react'
const Left = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
      <div className='p-6'>
        <h3 className='text-6xl font-bold mb-7'> Prospective <br /> <span className='text-gray-700'> Customer </span> <br /> Segmentation </h3>
        <p className='text-xl font-medium text-gray-500'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Id at voluptatum praesentium doloremque, quam nulla nisi commodi sed accusantium </p>
      </div>
      <div className=''>
        <MoveUpRight size={72} />
      </div>
    </div>
  )
}

export default Left
