const mongoose=require('mongoose');

module.exports.connectMongo=()=>{

    mongoose.connect(process.env.DB_URI,{family:4})
            .then(()=>console.log('Connected to DB'))
            .catch((err)=>{console.log("error ocurred",err)});
}