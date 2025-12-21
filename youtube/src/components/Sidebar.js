import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
    const isMenuOpen=useSelector(store=>store.app.isMenuOpen)
    
    if(!isMenuOpen) return null; //This is called Early Return Pattern
    // return  !isMenuOpen ? null :
    return (
        // isMenuOpen &&
        <div className="p-5 shadow-lg w-1/6">
            <ul className="justify-between">
                <li>
                   <Link to="/"> Home</Link>
                </li>
                <li>
                    Shots
                </li>
                <li>
                    Videos
                </li>
                <li>
                    Live
                </li>
            </ul>
            <h1 className="font-bold pt-5">Subscription</h1>
            <ul>
                <li>
                    Music
                </li>
                <li>
                    Sports
                </li>
                <li>
                    Gaming
                </li>
                <li>
                    Movies
                </li>
            </ul>
            <h1 className="font-bold pt-5">Explore</h1>
            <ul>
                <li>
                    Shopping
                </li>
                <li>
                    Music
                </li>
                <li>
                    Films
                </li>
                <li>
                    Live
                </li>
            </ul>
            <h1 className="font-bold pt-5">Watch Later</h1>
            <ul>
                <li>
                    Music
                </li>
                <li>
                    Sports
                </li>
                <li>
                    Gaming
                </li>
                <li>
                    Movies
                </li>
            </ul>
        </div>
    )
}
export default Sidebar;