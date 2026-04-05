const express = require('express');
const router = express.Router();
const path = require("path");
const Blog= require(path.join(__dirname, '..','Models','blog'));
const Comment= require(path.join(__dirname, '..','Models','comment'));
const auth=require(path.join(__dirname,'..','Middlewares','auth'));
const blogAuth = require(path.join(__dirname, '..', 'Middlewares', 'blogAuth'));
const upload=require(path.join(__dirname,'..','config','multerSetup'));


router.get('/add-new', auth,(req, res) => {
    res.render("addblog",{ blog:null });
});

router.post('/add-new',auth,upload.single('coverImage'), async (req, res) => {
    console.log(req.file);   
    try {
     const blog=await Blog.create({
        title: req.body.blogtitle,
        body: req.body.blogbody,
        coverPageUrl: req.file ? `/uploads/${req.file.filename}` : null,
        createdBy: req.session.user._id
    });
     res.redirect(`/blogs/${blog._id}`);
   
   } catch (error) {
    console.log("Blog creation error: ", error);
    res.redirect("/blogs/add-new");
   }
   
});

router.get("/:blogid",async (req,res)=>{
  const blog=await Blog.findById(req.params.blogid).populate("createdBy");
  const comments= await Comment.find({onWhichBlog : req.params.blogid}).populate("commentedBy").sort({ createdAt: -1 }).lean();
  res.render("blog",{ blog,comments });
});



router.get("/edit/:blogid",auth,blogAuth,async (req,res)=>
{
    const blog=await Blog.findById(req.params.blogid);
    res.render("addblog",{ blog });

});


router.post("/edit/:blogid",auth,blogAuth,upload.single('coverImage'),async (req,res)=>
{
    const { blogtitle,blogbody,coverImage }=req.body;
    console.log(req.file);
    await Blog.findByIdAndUpdate(req.params.blogid, {
        title: blogtitle,
        body: blogbody,
        coverPageUrl: req.file ? `/uploads/${req.file.filename}` : req.body.oldCoverImage // Use old cover image if no new image is uploaded        
    });
    res.redirect(`/blogs/${req.params.blogid}`);
});

router.get("/delete/:blogid",auth,blogAuth,async (req,res)=>
{
 
    await Blog.findByIdAndDelete(req.params.blogid);
    res.redirect("/");
});


router.post("/:blogid/comment",auth,async (req,res)=>
{
    await Comment.create({
      content:req.body.content,
      onWhichBlog:req.params.blogid,
      commentedBy:req.session.user._id

    });
    res.redirect(`/blogs/${req.params.blogid}`)

});



module.exports = router;