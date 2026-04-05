const express = require('express');
const bcrypt = require('bcrypt');
const path = require('path');
const router = express.Router();
const User = require(path.join(__dirname, '..', 'models', 'user'));
const upload=require('../config/multerSetup');

const { transporter }=require(path.join(__dirname, '..', 'config', 'gmailSetup'));

router.get('/', (req, res) => {
    let errorMsg=req.session.error;
    req.session.error = null;
    res.render('register',{ errorMsg });
})

// router.post('/', (req, res) => {
//     console.log(req.body);
//
//     const { name,email,pass,pass2 } = req.body;
//
//     User.findOne({Email:email})
//        .then(user => {
//         if (user) {
//             return res.redirect("/register");
//         }
//         if (pass!==pass2) {
//             return res.redirect("/register");
//         }
//
//           bcrypt.hash(pass,12)
//               .then(hashedPass=>{
//                   return User.create({
//                       Name: name,
//                       Email: email,
//                       Password: hashedPass,
//                   });
//               })
//               .then(user => {
//                   console.log("user created",user);
//                   res.redirect('/login');
//               })
//               .catch((err) => {console.log("an error occurred and i am inside the create and bcrypt hash wala then")});
//         })
//
//         .catch(err => console.log(err));
// })


router.post('/', upload.single('profileImage'), async (req, res) => {
    // console.log(req.body);
    const { name,email,pass,pass2 } = req.body;
    try {
        const user = await User.findOne({Email: email})
        if (user) {
            req.session.error="Email already exists";
            return res.redirect("/register");
        }
        if (pass !== pass2) {
            req.session.error="Passwords do not match";
            return res.redirect("/register");
        }
        const hashedPass = await bcrypt.hash(pass, 12);
        console.log("file info: ", req.file);
        
        await User.create({
            Name: name,
            Email: email,
            Password: hashedPass,
            ProfilePic: req.file ? `uploads/${req.file.filename}` : undefined
        });
        console.log("user created");


        await transporter.sendMail({
            from:process.env.GMAIL,
            to:email,
            subject:"about signup",
            html:"<h1>Signup successful</h1>"
        });

        res.redirect("/login");


    }
    catch(err)
    {
        console.log(err);
        res.redirect("/register");
    }
})

module.exports = router;
