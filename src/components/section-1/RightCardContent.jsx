import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute h-full w-full top-0 left-0 p-6 flex flex-col justify-between'>
        <h2 className='bg-white rounded-full   h-10 w-10 flex justify-center items-center text-2xl font-semibold'>{props.idx}</h2>
        <div>
            <p className='text-lg leading-normal mb-5 text-white'>{props.intro}</p>
        
        <div className='flex justify-between'>
            <button className='bg-blue-600 font-medium px-8 rounded-full text-white'>{props.tag}</button>
            <button className='bg-blue-600 font-medium px-4 py-3 rounded-full text-white'><i className='ri-arrow-right-line'></i></button>
        </div></div>
      </div>
  )
}

export default RightCardContent