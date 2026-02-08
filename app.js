const express = require('express');
const app = express();
const cookieParser = require('cookie-parser');
const path = require('path');
const userRoutes = require('./routes/userRoutes')
const productRoutes = require('./routes/productRoutes')
const ownerRoutes = require('./routes/ownerRoutes')

const db = require('./config/mongoose-connection');

app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine' , "ejs");

app.use('/owners', ownerRoutes);  // routers and controllers 
app.use('/users', userRoutes);
app.use('/products', productRoutes);

app.listen(3000)