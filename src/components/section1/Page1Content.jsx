import React from 'react'
import Leftcontent from './leftcontent'
import Rightcontent from './rightcontent'

const Page1Content = (props) => {
  return (
    <div className=' py-6 pb-16 pt-6 gap-10 flex items-center h-[90vh] px-18'>
      <Leftcontent />
      <Rightcontent user={props.user} />
    </div>
  )
}

export default Page1Content
