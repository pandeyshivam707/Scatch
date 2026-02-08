const mongoose = require('mongoose');

mongoose
.connect("mongodb://localhost:27017/scatch")
.then(() => console.log('Connected to DB'))
.catch((err) => console.log(err))

module.exports = mongoose.connection;