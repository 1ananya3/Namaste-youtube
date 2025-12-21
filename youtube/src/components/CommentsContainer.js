import { commentData } from "../utils/commentData"
import CommentList from "./CommentList"

const CommentsCotainer = () => {
    return (
        <div className="m-5 p-2">
            <h1 className="text-2xl font-bold">Comments:</h1>
            <CommentList comments={commentData}/>
        </div>
    )
}
export default CommentsCotainer