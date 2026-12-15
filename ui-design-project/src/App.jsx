import React from 'react'
import Hero from './components/Hero/Hero'

const App = () => {
  const cardData = [
    { img: 'https://plus.unsplash.com/premium_photo-1661641353075-f0eaf2d82aae?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', desc: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptas quod itaque quisquam, hic soluta amet?', tag: 'Satisfied' },
    { img: 'https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Cumque impedit ea tenetur corporis repellat accusamus.', tag: 'Excellent' },
    { img: 'https://plus.unsplash.com/premium_photo-1658506656752-4f1b1c1d5916?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', desc: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Optio omnis doloremque, obcaecati error tempore qui!', tag: 'Not Sure' }
  ]
  return (
    <Hero cardData={cardData} />
  )
}

export default App
