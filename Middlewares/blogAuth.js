const Blog= require("../Models/blog");


module.exports=async (req,res,next)=>
{
    const blog=await Blog.findById(req.params.blogid);
    if (!blog) {
        return res.status(404).send("Blog not found");
    }
    if(blog.createdBy.toString() !== req.session.user._id.toString())
    {
        res.status(403);
        return res.send("You are not authorized to delete this blog");
    }
    next();
}