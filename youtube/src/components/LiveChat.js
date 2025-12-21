import { useEffect, useState } from "react"
import ChatMessage from "./ChatMessage"
import { useDispatch, useSelector } from "react-redux"
import { addMessage } from "../utils/chatSlice"
import { generate, generateRandomMessage } from "../utils/helper"

const LiveChat=()=>{
    const [liveMessage,setLiveMessage] =useState("")
    const dispatch=useDispatch()
    const chatMessages=useSelector(store=>store.chat.messages)
    useEffect(()=>{
        const i = setInterval(()=>{
            //api polling 
            // console.log("api polling")
            dispatch(addMessage({
                name:generate(),
                message:generateRandomMessage(20) +"🎉"
            }))
        },1000)
        return ()=>{
            clearInterval(i)
        }
    },[])
    return(
        <div className="w-1/3">
            <div className="h-[500px] px-8 ml-5 rounded-lg border border-black overflow-y-scroll flex flex-col-reverse">
                {/* Dont use index as key create proper id  */}
            {chatMessages.map((chat,index)=><ChatMessage key={index} name={chat.name} message={chat.message}/>)}
        </div>
        <form onSubmit={(e)=>{e.preventDefault()
            dispatch(addMessage({
                name:'Ananya',
                message:liveMessage
            }))
                  setLiveMessage("")
        }} className="p-2 ml-5 border border-black">
            <input type="text" className="w-96 border border-black rounded-sm" 
            value={liveMessage}
            onChange={(e)=>setLiveMessage(e.target.value)}/>
            <button className="px-2 mx-2 bg-green-700 text-white rounded-sm">Send</button>
        </form>
        </div>
    )
}
export default LiveChat