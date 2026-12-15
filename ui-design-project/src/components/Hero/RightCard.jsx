import React from 'react'
import { MoveRight } from 'lucide-react'
// import RightCardContent from './RightCardContent'
const RightCard = (props) => {
  const cardData = props.cardData
  console.log(cardData)
  return (
    <div className='flex flex-nowrap h-full w-full  overflow-x-auto gap-5'>
      {cardData.map((value, index) => (
        <div className='h-full shrink-0 relative overflow-hidden w-70 bg-blue-400 rounded-4xl'>
          <img className='object-cover h-full' src={value.img} />
          <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between bg-black/50'>
            <h2 className='text-2xl font-semibold bg-white w-10 h-10 flex justify-center items-center rounded-full'>{index + 1}</h2>
            <div>
              <p className='text-lg text-white mb-10 leading-relaxed '>{value.desc}</p>
              <div className='flex justify-between items-center'>
                <button className='text-lg font-medium bg-blue-600 px-8 py-2 rounded-full text-white'>{value.tag}</button>
                <button className='text-xl font-semibold bg-blue-600 px-3 py-2 rounded-full text-white'> <MoveRight /> </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default RightCard
