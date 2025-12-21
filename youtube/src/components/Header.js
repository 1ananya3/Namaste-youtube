import { useDispatch } from "react-redux";
import { toogleMenu } from "../utils/appSlice";
import {HAMBURGER_MENU,YOUTUBE_LOGO,USER_LOGO} from "../utils/constants.js"
const Header = () => {
    const dispatch = useDispatch()
    const toogleMenuHandler = ()=>{
        dispatch(toogleMenu())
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
                <input className="border-gray-400 border-solid border w-1/2 p-2 rounded-l-full" type="text" />
                <button className="border border-gray-400 py-2 px-5 bg-gray-100 rounded-r-full">🔍</button>
            </div>
            <div className="col-span-1">
                <img className="h-8" src={USER_LOGO} alt="user logo" />
            </div>
        </div>
    )
}
export default Header;