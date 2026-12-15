import React from 'react'
import Navbar from './Navbar'
import Left from './Left'
import Right from './Right'
import Main from './Main'

const Hero = (props) => {
  return (
    <div className='h-screen w-full '>
      <Navbar />
      <Main cardData={props.cardData} />
    </div>
  )
}

export default Hero
