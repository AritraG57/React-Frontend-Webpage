
import LeftContent from './LeftContent'
import RightContent from './RightContent.jsx'

const Page1Content = (props) => {
  return (
    <div className='px-8  py-10 flex items-center gap-10 h-[90vh] '>
      <LeftContent />
      <RightContent users = {props.users}/>
    </div>
  )
}

export default Page1Content
