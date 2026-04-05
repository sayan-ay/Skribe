const express = require('express');
const router = express.Router();
const path = require("path");
const User = require(path.join(__dirname, '..', 'models', 'user'));
const bcrypt = require('bcrypt');

router.get('/', (req, res) => {
    let errorMsg=req.session.error;
    req.session.error = null;
    res.render('login',{ errorMsg });
})

router.post('/', async (req, res) => {

    const { email,pass }= req.body;

    try {
        const user = await User.findOne({Email: email});
        if (!user) {
            console.log("No such email found");
            req.session.error="Invalid email or password";
            return res.redirect("/login");
        }
        const isMatchPass = await bcrypt.compare(pass,user.Password);
        if (isMatchPass) {
            console.log("Password match");
            req.session.user=user;
            req.session.isLoggedIn = true;
            res.redirect('/');
        } else {
            console.log("Password not match");
            req.session.error="Invalid email or password";
            return res.redirect("/login");
        }
    }
    catch(err){
        console.log("error ocurred",err);
    }


})

module.exports = router;
