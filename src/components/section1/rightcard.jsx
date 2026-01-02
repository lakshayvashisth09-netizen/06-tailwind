import React from 'react'
import RightCardcontent from './rightcardcontent'
const rightcard = (props) => {
  return (
    <div className='h-full w-80 p rounded-4xl overflow-hidden relative shrink-0'>
      <img className='h-full w-full object-cover' src={props.img} alt="" />
      <RightCardcontent id={props.id} tag={props.tag} />
    </div>
  )
}

export default rightcard
