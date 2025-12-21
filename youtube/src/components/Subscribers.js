import { useEffect, useState } from "react"
import { CHANNEL_DETAILS_BY_CHANNEL_ID, SUBSCRIBER_COUNT } from "../utils/constants";

const Subscribers=({id})=>{
    const [count ,setCount]=useState(null)
    useEffect(()=>{
        if(!id) return
        getSubscriberCount();
    },[id])
    const getSubscriberCount=async()=>{
        const data=await(await fetch(CHANNEL_DETAILS_BY_CHANNEL_ID+id)).json()
        setCount(data?.items[0])
    }
    return (
        <div>
            <span className="text-sm text-gray-500">{count?.statistics?.subscriberCount} Subscribers</span>
        </div>
    )
}
export default Subscribers