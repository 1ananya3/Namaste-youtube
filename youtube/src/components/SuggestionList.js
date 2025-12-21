import { useEffect, useState } from "react"
import { YOUTUBE_SUGGGESTED_VIDEO } from "../utils/constants"
import SuggestionCard from "./SuggestionCard"
import { Link } from "react-router-dom"


const SuggestionList=()=>{
    const[suggestedData, setSuggestedData]=useState(null)
    useEffect(()=>{
        getSuggestedVideo()
    },[])
    const getSuggestedVideo=async()=>{
        const data = await(await fetch(YOUTUBE_SUGGGESTED_VIDEO)).json()
        setSuggestedData(data?.items)

    }
    if(!suggestedData) return
    return(
        <div className="overflow-x-hidden">
            {/* <Link to={"/watch/v="+suggestedData?.id}><SuggestionCard info={suggestedData?.[0]}/></Link> */}
            {suggestedData.map((suggestedVideo)=><Link to={"/watch?v="+suggestedVideo?.id}><SuggestionCard key={suggestedVideo?.id} 
            info={suggestedVideo}/></Link>)}
        </div>
    )
}
export default SuggestionList