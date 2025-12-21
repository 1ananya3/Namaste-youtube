
import LiveChat from "./LiveChat"
import MainVideo from "./MainVideo"
import Suggestions from "./Suggestions"

const WatchPage = () => {
    return (
       <div className="flex w-full mt-5">
        <MainVideo/>
            <LiveChat/>
        <div className="flex flex-col">
        {/* <Suggestions/> */}
        </div>
       </div>
    )
}
export default WatchPage