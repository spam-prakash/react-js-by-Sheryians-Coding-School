import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-5 px-10'>
      <button className='bg-black text-white uppercase py-1 px-3 rounded-full items-center'>
        Target Audience
      </button>
      <button className='bg-gray-100 text-black uppercase py-1 px-3 rounded-full items-center tracking-widest text-sm'>
        Digital Banking Partner
      </button>
    </div>
  )
}

export default Navbar
