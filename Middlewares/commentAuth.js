const Comment= require("../Models/comment");


module.exports=async (req,res,next)=>
{
    const comment=await Comment.findById(req.params.commentid);
    if (!comment) {
        return res.status(404).send("Comment not found");
    }
    if(comment.commentedBy.toString() !== req.session.user._id.toString())
    {
        res.status(403);
        return res.send("You are not authorized to delete this comment");
    }
    next();
}