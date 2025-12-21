import Comment from "./Comment";

const CommentList = ({ comments }) => {
    //Dont use index as keys
    return (comments.map((comment, index) =>
        <div>
            <Comment key={index} data={comment} />
            <div className="pl-5 border border-l-black ml-5">
                <CommentList comments={comment.replies} />
                {/* <Comment key={index} data={comment} />
            <Comment key={index} data={comment} />
            <Comment key={index} data={comment} />  */}
            {/* every comments has list of  its own replies(comments - which is children) */}
            {/* what are these replies at the end of the day? - list of comment at end of the day */}

            </div>
        </div>
    ))
}
export default CommentList;