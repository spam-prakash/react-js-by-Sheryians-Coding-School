import React from 'react'
import { Bookmark, DollarSign, Share, Star } from 'lucide-react'

const Card = (props) => {
  return (
    <div className='card'>
      <div className='top'>
        <Share id='share' color='#111' />
      </div>
      <div className='hero'>
        <img src={props.image} alt='' />
        <h1>{props.name}</h1>
        <p>{props.role}</p>
        <div className='tags'>
          {props.tags.map((value, index) => (
            <span>{value}</span>
          ))}
        </div>
      </div>
      <div className='stat'>
        <div className='rating stat-value'>
          <Star size={30} />
          <p>{props.rating} <span>Rating</span></p>
        </div>
        <div className='rating stat-value'>
          <DollarSign size={30} />
          <p>{props.totalEarned} <span>Earned</span></p>
        </div>
        <div className='rating stat-value'>
          <DollarSign size={30} />
          <p>{props.chargePerHour} <span>Rate</span></p>
        </div>
      </div>
      <div className='bottom'>
        <button>Get in touch</button>
        <Bookmark size={50} id='icon' />
      </div>
    </div>
  )
}

export default Card
