import React from 'react'
import Left from './Left'
import Right from './Right'

const Main = (props) => {
  return (
    <div className='py-10 flex gap-10 items-center justify-between h-[90vh] px-18'>
      <Left />
      <Right cardData={props.cardData} />
    </div>
  )
}

export default Main
