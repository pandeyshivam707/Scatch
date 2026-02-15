const userModel = require('../models/usermodel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {generateToken} = require('../utils/generateTokens');


module.exports.registerUser = async(req,res) => {
    try{
        let {email, password, fullname} = req.body;

        let user = await userModel.findOne({email : email});

        if(user) {
            req.flash('error', 'User already exist');
            return res.redirect('/');
        }
        bcrypt.genSalt(10, (err,salt) => {
            bcrypt.hash(password, salt , async(err, hash) => {
                if(err) {
                    req.flash('error', err.message);
                    return res.redirect('/');
                }
                else{ 
                let user = await userModel.create({
                    email ,
                    password : hash,
                    fullname,
                });

                let token = generateToken(user);
                res.cookie('token' , token);
                res.redirect('/shop');
                }
            });
        });
    }catch(err){
        req.flash('error', err.message);
        res.redirect('/');
    }
}

module.exports.loginUser = async(req,res) => {
    let {email , password} = req.body;
    let user = await userModel.findOne({email : email});

    if(!user) {
        req.flash('error', 'Email or password is incorrect');
        return res.redirect('/');
    }

    bcrypt.compare(password, user.password , (err,result) => {
        if(result){
            let token = generateToken(user);
            res.cookie("Token" , token);
            res.redirect('/shop');
        }else{
            req.flash('error', 'Email or password is incorrect');
            res.redirect('/');
        }
    })
}

module.exports.logOut = (req,res) => {
    res.clearCookie('Token');
    res.redirect('/');
}