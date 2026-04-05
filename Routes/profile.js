const express = require('express');
const router = express.Router();
const path = require("path");
const Blog= require(path.join(__dirname, '..','Models','blog'));
const Comment= require(path.join(__dirname, '..','Models','comment'));
const User= require(path.join(__dirname, '..','Models','user'));
const auth = require(path.join(__dirname, '..', 'Middlewares', 'auth'));
const upload=require(path.join(__dirname,'..','config','multerSetup'));


router.get("/:userid",async (req,res)=>
{
    const userid=req.params.userid;
    const profileUser=await User.findById(userid);
    const blogsByThisUser=await Blog.find({createdBy : userid}).lean();
    console.log(blogsByThisUser)
    const commentsByThisUser=await Comment.find({commentedBy : userid}).lean();
    console.log(commentsByThisUser)


   res.render("profile",{ profileUser,blogsByThisUser,commentsByThisUser });
});

router.post("/:userid/edit", auth, upload.single("ProfilePic"), async (req, res) => {
    const userid = req.params.userid;
    if (userid.toString() !== req.session.user._id.toString()) {
        return res.status(403).send("You are not authorized to edit this profile");
    }
    await User.findByIdAndUpdate(userid, {
        Name: req.body.name,
        ProfilePic: req.file ? `uploads / ${ req.file.filename }` : req.body.oldProfilePic // Use old profile picture if no new image is uploaded
    });
    res.redirect(`/users/${userid}`);
});
    

module.exports = router;