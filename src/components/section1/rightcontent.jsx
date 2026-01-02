import React from 'react'
import Rightcard from './rightcard'

const rightcontent = ( props) => {
  console.log(props.user);
  return (
    <div id='right' className='h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto rounded-4xl'>
     {props.user.map(function(elem,idx) {
       return <Rightcard key={idx} id={idx} img={elem.img} tag={elem.tag} />
     })}
    </div>
  )
}

export default rightcontent
