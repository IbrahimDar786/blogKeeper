
const express = require("express");
const router = express.Router();
const cookie = require("cookie-parser");
const userModel = require("../models/user");
const postModel = require("../models/post");
const jwt = require("jsonwebtoken");

const bcrypt = require("bcrypt")

require("dotenv").config();

const secret = process.env.SECRET_KEY;





// router.get('/', async (req, res) => {
//     console.log("Get request received");
//     try {
//         res.render('index');

//     } catch (error) {
//         res.json("Interanl server error, ", error.message)
//     }
// })


router.get('/', async (req, res) => {
    console.log("Get request received");
    try {
        res.render('home');

    } catch (error) {
        res.json("Interanl server error, ", error.message)
    }
})

router.get('/login', (req, res) => {
    res.render('login');
})



router.get('/profile', isLoggedIn, async (req, res) => {
    // res.json({user : req.user})
    let user = await userModel.findOne({ email: req.user.email }).populate("posts");
    // console.log(user);

    res.render('profile', { user });
})

router.get('/register', async (req, res) => {
    res.render('signUp');
})



router.post('/post', isLoggedIn, async (req, res) => {

    let user = await userModel.findOne({ email: req.user.email });

    let { content } = req.body;

    let post = await postModel.create({
        user: user._id,
        content
    })


    user.posts.push(post._id);
    await user.save();

    res.redirect('profile');
})



router.post('/register', async (req, res) => {


    console.log("POST request received");


    try {

        let { name, username, password, email, age } = req.body;



        let user = await userModel.findOne({ email });
        if (user) {
            return res.status(500).send("User already registered");
        }
        // res.send("working");

        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password, salt, async (err, hash) => {
                // console.log(hash);
                let user = await userModel.create({
                    name,
                    username,
                    password: hash,
                    email,
                    age
                });


                let token = jwt.sign({ email: email, userid: user._id }, secret);
                res.cookie("token", token);
                // console.log(token);

                // res.send("Created user successfully!", user);
                res.redirect('/api');

            })


        })



    } catch (error) {
        res.send("Interanl server error, ", error.message)
    }
})


router.post('/login', async (req, res) => {
    console.log("POST request of login received");
    try {

        let { password, email } = req.body;



        let user = await userModel.findOne({ email });


        bcrypt.compare(password, user.password, (err, result) => {
            console.log("result is ", result);
            if (result) {
                let token = jwt.sign({ email: user.email, userid: user._id }, secret);
                res.cookie("token", token);
                //    console.log("token set:  ", token);

                //    res.status(200).send("You can Login");



            }
            //  res.redirect('login');
            res.redirect('/api');

        })

    } catch (error) {
        res.send("Interanl server error, ", error.message)
    }
})

router.get('/logout', (req, res) => {
    res.cookie("token", "");
    res.redirect("login");
})

router.get('/contact', (req, res) => {
    res.render('contact');
    // res.send("contact")
})

router.get('/about', (req, res) => {
    res.render('about');
})




function isLoggedIn(req, res, next) {
    //  console.log(req.cookies);
    if (req.cookies.token === "") {
        console.log("you are not logged In");
        return res.redirect("login");
    } else {
        let data = jwt.verify(req.cookies.token, secret);
        req.user = data;

    }
    next();

}


module.exports = router