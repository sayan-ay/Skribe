const express = require('express');
const router = express.Router();
const path = require("path");
const Comment= require(path.join(__dirname, '..','Models','comment'));
const auth=require(path.join(__dirname,'..','Middlewares','auth'));
const commentAuth=require(path.join(__dirname,'..','Middlewares','commentAuth'));


router.post('/edit/:commentid',auth,commentAuth,async (req,res)=>
{
    const { content }=req.body.content;
    const comment=await Comment.findById(req.params.commentid);
    await Comment.findByIdAndUpdate(comment._id, {
        content: content
    });
    res.redirect(`/blogs/${comment.onWhichBlog}`);   
    
});

router.get("/delete/:commentid",auth,commentAuth,async (req,res)=>
{
    const comment=await Comment.findById(req.params.commentid);
    await Comment.findByIdAndDelete(comment._id);
    res.redirect(`/blogs/${comment.onWhichBlog}`); 
});

module.exports = router;