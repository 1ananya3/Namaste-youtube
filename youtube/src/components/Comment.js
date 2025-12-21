import { USER_LOGO } from "../utils/constants"

const Comment=({data})=>{
    const {name,text}=data
    return (
        <div className="flex my-2 p-5 shadow-lg bg-gray-100 rounded-lg">
            <img className="w-12 h-12" src={USER_LOGO} alt="user image comment"/>
            <div className="px-3">
                <p className="font-bold">{name}</p>
                <p>{text}</p>
            </div>
        </div>
    )
}
export default Comment