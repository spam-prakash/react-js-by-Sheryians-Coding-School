import React from 'react'
import RightCard from './RightCard'

const Right = (props) => {
  return (
    <div className='p-4 h-full w-2/3'>
      <RightCard cardData={props.cardData} />
    </div>
  )
}

export default Right
