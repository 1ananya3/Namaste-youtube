import React from 'react'
import { USER_LOGO } from '../utils/constants'

const ChatMessage = ({name,message}) => {
  return (
    <div className='flex items-center shadow-sm p-2'>
      <img className="h-8" src={USER_LOGO} alt='user icon in live chat'/>
      <span className='px-2 font-bold'>{name}</span>
      <span>{message}</span>
    </div>
  )
}

export default ChatMessage
