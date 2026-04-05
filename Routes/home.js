const express = require('express');
const router = express.Router();
const path = require("path");
const Blog= require(path.join(__dirname, '..','Models','blog'));

let blogs=[];

router.get("/", async (req, res) => {
    
     try {
        const blogs = await Blog.find()
        .populate("createdBy")
        .sort({createdAt: -1})
        .lean();
        res.render('home', {
            blogs: blogs
        });
    } catch(err) {
        console.log(err);
        res.send("error: " + err.message);
    }

})

module.exports = router;
