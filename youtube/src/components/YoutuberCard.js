import { useEffect, useState } from "react"
import { CHANNEL_DETAILS_BY_CHANNEL_ID } from "../utils/constants"

const YoutuberCard=({id})=>{
  const [channelImage,setChannelImage] = useState(null)
    useEffect(() => {
        if(!id) return
            getChannelDetailsByChannelId()
    }, [id])
    const getChannelDetailsByChannelId = async () => {
        const data = await (await fetch(CHANNEL_DETAILS_BY_CHANNEL_ID + id)).json()
        setChannelImage(data?.items[0])
    }
     if(!id || !channelImage) return 
    return (
        <div>
            <img className="h-10 rounded-full" src={channelImage?.snippet?.thumbnails?.high?.url} alt="user logo" />
        </div>
    )
}
export default YoutuberCard