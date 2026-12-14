import React from 'react'
import Card from './components/Card'

const App = () => {
  const data = [
    {
      name: 'Prakash Kumar',
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, officiis!',
      image: 'https://plus.unsplash.com/premium_photo-1795542163203-f8f6a8bdb107?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    },
    {
      name: 'Prince',
      desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia, atque.',
      image: 'https://plus.unsplash.com/premium_photo-1796916950084-af1954dd5bc3?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'
    }
  ]
  return (
    <div className='parent'>
      {data.map((value, index) => {
        return <Card key={index} name={value.name} desc={value.desc} image={value.image} />
      })}
    </div>

  )
}

export default App
