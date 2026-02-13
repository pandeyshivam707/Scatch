const express = require('express');
const ownerModel = require('../models/owners-model');
const router = express.Router();

if(process.env.NODE_ENV === 'development'){
    router.post('/create', async(req,res) => {
       const owners = await ownerModel.find();

       if(owners.length > 0){
        return res.status(500).send(`You can't create a new owner`);
       }

       const {ownername , email, password}  = req.body ;

       const createdOwner = ownerModel.create({
        ownername ,
        email ,
        password,
       });
       
       res.send('Owner created');
    })
}

module.exports = router;