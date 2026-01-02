import React from 'react'
import 'remixicon/fonts/remixicon.css'
import Arrow from './arrow'
import HeroText from './herotext'

const leftcontent = () => {
  return (
    <div className='h-full w-1/3 flex flex-col justify-between'>
      
   <HeroText />
   <Arrow />
    </div>
  )
}

export default leftcontent
