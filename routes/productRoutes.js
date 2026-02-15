const express = require('express');
const router = express.Router();
const Product = require("../models/productmodel");

router.get('/', async (req, res) => {

    const products = await Product.find();   // assuming mongoose model

    res.render("shop", { products });
});


module.exports = router;