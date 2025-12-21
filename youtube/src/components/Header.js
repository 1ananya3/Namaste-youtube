import { useDispatch, useSelector } from "react-redux";
import { toogleMenu } from "../utils/appSlice";
import { HAMBURGER_MENU, YOUTUBE_LOGO, USER_LOGO, YOUTUBE_SEARCH_API } from "../utils/constants.js"
import { useEffect, useState } from "react";
import { cacheResults } from "../utils/searchSlice.js";
const Header = () => {
    const dispatch = useDispatch()
    const toogleMenuHandler = () => {
        dispatch(toogleMenu())
    }
    const [searchQuery, setSearchQuery] = useState("")
    const [suggestions, setSuggestions] = useState([])
    const [showSUggestion, setShowSuggestion] = useState(false)
    const searchCache=useSelector((store)=>store.search)
    useEffect(() => {
        const timer = setTimeout(() => { 
            if(searchCache[searchQuery]){
                /**
                 *searchCache = {
                 * "iphone":["iphone 12","iphone 13"]
                 * }
                 * searchQuery="iphone"
                 */
                setSuggestions(searchCache[searchQuery])
            }
            else {
                getSearchSuggestions() 
            }
            }, 200)
        return () => {
            clearInterval(timer)
        }
    }, [searchQuery])
    const getSearchSuggestions = async () => {
        console.log(searchQuery)
        const data = await (await fetch(YOUTUBE_SEARCH_API + searchQuery)).json()
        setSuggestions(data[1])
        //update cache
        dispatch(cacheResults({
            [searchQuery]:data[1]
        }))
    }
    return (
        <div className="grid grid-flow-col p-5 shadow-lg ">
            <div className="flex col-span-1">
                <img onClick={() => toogleMenuHandler()}
                    className="cursor-pointer h-8"
                    src={HAMBURGER_MENU}
                    alt="hamburger menu" />
                <a href="/">
                    <img
                        className="h-8 mx-2"
                        src={YOUTUBE_LOGO}
                        alt="youtube logo" />
                </a>
            </div>
            <div className="col-span-10 text-center">
                <div>
                    <input className="border-gray-400 border-solid border w-1/2 p-2 rounded-l-full" type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => setShowSuggestion(true)}
                        onBlur={() => setShowSuggestion(false)} />
                    <button className="border border-gray-400 py-2 px-5 bg-gray-100 rounded-r-full">🔍</button>
                </div>
                {showSUggestion &&
                    (<div className="absolute w-[33.5rem] left-[543px] bg-white py-2 px-5 shadow-lg rounded-lg text-start border border-gray-100 ">
                        <ul>
                            {suggestions.map((i) => <li key={i} className="py-2 shadow-sm hover:bg-gray-100">
                                {i}
                            </li>)}
                        </ul>
                    </div>)}
            </div>

            <div className="col-span-1">
                <img className="h-8" src={USER_LOGO} alt="user logo" />
            </div>
        </div>
    )
}
export default Header;