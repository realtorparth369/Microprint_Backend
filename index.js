const express = require('express');
const cors = require('cors');
const userRoute = require('./user');

const app = express();
const path = require('path');


app.use(cors());
app.use(express.urlencoded({extended: true}));
app.use(express.json());


app.use('/api/user',userRoute);


module.exports = app;