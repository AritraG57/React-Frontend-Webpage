import React from 'react'
import RightCard from './RightCard'
const RightContent = (props) => {
  return (
    <div id='right' className='h-full w-2/3 p-6 flex  gap-6 flex-nowrap overflow-x-auto pb-10'>
      {props.users.map((user)=> {
        return <RightCard user = {user}></RightCard>
      })}



    </div>
  )
}

export default RightContent