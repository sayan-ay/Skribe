const mongoose=require('mongoose');


const blogSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    body:
        {
            type:String,
            required:true
        },
    coverPageUrl:{
        type:String,
        // required:false,
        default:"https://placehold.co/800x400"
    },
    createdBy:
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"User"
        }

},
    {timestamps : true}
)

module.exports=mongoose.models.Blog || mongoose.model("Blog",blogSchema);