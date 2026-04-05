require('dotenv').config();


const express = require('express');
const cookieParser = require('cookie-parser');
const session=require('express-session');
const { MongoStore }=require('connect-mongo');
const mongoose = require('mongoose');


const { connectMongo }=require("./config/dbConnect");
connectMongo();



const homeRoute=require('./Routes/home');
const loginRoute=require('./Routes/login');
const registerRoute=require('./Routes/register');
const addBlogRoute=require('./Routes/addBlog');
const profileRoute=require('./Routes/profile');
const commentsRoute = require('./Routes/comments');
const logoutRoute = require('./Routes/logout');



const app = express();

const MongoSessionStore=MongoStore.create(
    {
        mongoUrl:process.env.DB_URI,
        collectionName:"sessions",
    }
);

app.use(express.static('public'));
app.use(express.urlencoded({ extended:true }));
app.set("view engine", "ejs");
app.use(cookieParser());
app.use(session({
    secret:'cataphract',
    store:MongoSessionStore,
    resave:false,
    saveUninitialized:false,
    cookie:{
       httpOnly:true
    }
}));

// app.js - add this after session setup, before routes
app.use((req, res, next) => {
    res.locals.user = req.session.user || null;
    res.locals.isLoggedIn = req.session.isLoggedIn || false;
    next();
});

app.use('/',homeRoute);
app.use('/login',loginRoute);
app.use('/register',registerRoute);
app.use('/blogs',addBlogRoute);
app.use('/users',profileRoute);
app.use('/comments', commentsRoute);
app.use('/logout', logoutRoute);

mongoose.connection.once('open', () => {
    app.listen(process.env.PORT, () => console.log(`Listening on ${process.env.PORT}`));
})
