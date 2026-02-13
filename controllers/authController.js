const userModel = require('../models/usermodel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {generateToken} = require('../utils/generateTokens');


module.exports.registerUser = async(req,res) => {
    try{
        let {email, password, fullname} = req.body;

        let user = await userModel.findOne({email : email});

        if(user) return res.status(401).send('User already exist');
        bcrypt.genSalt(10, (err,salt) => {
            bcrypt.hash(password, salt , async(err, hash) => {
                if(err) return res.send(err.message);
                else{ 
                let user = await userModel.create({
                    email ,
                    password : hash,
                    fullname,
                });

                let token = generateToken(user);
                res.cookie('token' , token);
                res.send('user created successfully');
                }
            });
        });
    }catch(err){
        res.send(err.message);
    }
}

module.exports.loginUser = async(req,res) => {
    let {email , password} = req.body;
    let user = await userModel.findOne({email : email});

    if(!user)return res.send('Email or password is incorrect');

    bcrypt.compare(password, user.password , (err,result) => {
        if(result){
            let token = generateToken(user);
            res.cookie("Token" , token);
            res.send('You are logged in');
        }else{
            res.status(400).send('Email or password is incorrect');
        }
    })
}