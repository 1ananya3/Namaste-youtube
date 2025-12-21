import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { closeMenu } from "../utils/appSlice"
import { data,  useSearchParams } from "react-router-dom"
import { VIDEO_DETAILS_BY_ID, YOUTUBE_IFRAME } from "../utils/constants"
import YoutuberCard from "./YoutuberCard"
import Subscribers from "./Subscribers"
import CommentsContainer from "./CommentsContainer"

const MainVideo = () => {
    const [videoData, setVideoData] = useState(null)
    const dispatch = useDispatch()
    const [params] = useSearchParams()
    useEffect(() => {
        dispatch(closeMenu())
        getVideoDetailsById()
    }, [])
    const getVideoDetailsById = async () => {
        const data = await (await fetch(VIDEO_DETAILS_BY_ID + params.get("v"))).json()
        setVideoData(data?.items[0])
    }

    if (!data) return;
    return (
        <div className="w-2/3 px-8">
            <iframe width="1000" height="500"
                src={YOUTUBE_IFRAME + params.get("v")}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen></iframe>
            <h1 className="font-bold text-xl my-2">{videoData?.snippet?.localized?.title}</h1>
            <div className="flex justify-between">
                <div className="flex flex-row">
                    <YoutuberCard id={videoData?.snippet?.channelId}/>
                    <div className="flex flex-col px-2">
                        <span className="text-sm font-bold">{videoData?.snippet?.channelTitle}</span>
                        {/* <span className="text-sm text-gray-500">Subscribers</span> */}
                        <Subscribers id={videoData?.snippet?.channelId}/>
                    </div>
                    <button className="bg-black text-white rounded-full px-5 py-2 mx-2">Join</button>
                    <button className="bg-gray-100 rounded-full px-5 py-2 mx-2">🔔 🔽</button>
                </div>
                <div className="flex flex-row">
                    <div className="mx-2">
                        <button className="bg-gray-100 rounded-l-full px-5 py-2 border-gray-400 border-solid border ">
                            👍 {videoData?.statistics?.likeCount}</button>
                        <button className="bg-gray-100 rounded-r-full px-5 py-2 border-gray-400 border">👎</button>
                    </div>
                    <button className="bg-gray-100 rounded-full px-5 py-2 mx-2">Share</button>
                    <button className="bg-gray-100 rounded-full px-5 py-2 mx-2">⬇ Download</button>
                </div>
            </div>
            <CommentsContainer/>
        </div>
    )
}
export default MainVideo