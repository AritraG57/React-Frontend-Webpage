import React from 'react'
import RightCardContent from './RightCardContent'
const RightCard = (props) => {
    return (
        <div className='h-full bg-amber-700 w-70 rounded-4xl overflow-hidden relative flex-shrink-0'>
            <img src={props.user.img} alt="" className='h-full w-full object-cover' />
            <RightCardContent intro={props.user.intro} tag={props.user.tag} idx = {props.user.idx}></RightCardContent>
        </div>
    )
}

export default RightCard
