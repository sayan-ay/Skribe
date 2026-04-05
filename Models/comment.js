const mongoose=require('mongoose');

const commentSchema=mongoose.Schema({
    content:{
        type:String,
        required:true

    },
    onWhichBlog:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Blog"
    },
    commentedBy:{
         type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
},
{   timestamps : true  }
);

module.exports=mongoose.models.Comment || mongoose.model("Comment",commentSchema);