import { useEffect, useState } from "react"
import { YOUTUBE_VIDEO_API } from "../utils/constants"
import VideoCard, { AdVideoCard } from "./VideoCard"
import { Link } from "react-router-dom"

const VideoContainer = ()=>{
    const [videos ,setVideos]=useState([])
    useEffect(()=>{
        getVideos()
    },[])
    const getVideos=async()=>{
        const data=await(await fetch(YOUTUBE_VIDEO_API)).json()
        setVideos(data.items)
    }
    return(
        <div className="flex flex-wrap">
            <AdVideoCard info={videos[0]}/>
            {videos.map(video=> <Link to={"/watch?v="+video.id}><VideoCard key={video.id} info={video}/></Link>)}
            {/* <VideoCard info={videos[0]}/> */}
        </div>
    )
}
export default VideoContainer;