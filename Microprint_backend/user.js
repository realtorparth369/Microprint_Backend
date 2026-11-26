const express = require('express');
const router = express.Router();
// const jwt = require('jsonwebtoken');
require('dotenv').config();
// const otpGenerator = require('otp-generator');
const nodemailer = require('nodemailer');
// const multer = require('multer');

const app = express();

const axios = require('axios');




router.post('/email', (req, res) => {
    const data = req.body;
    console.log(data.name)
    var transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: 'paramsolutionsotp@gmail.com',
            pass: 'lmukdngstebmywzd'
        }
    });
    
    // Company: `+data.company+`
    // 'info@microprint.ca'
    var mailOptions = {
        from: 'paramsolutionsotp@gmail.com',
        to: data.emailid,
        subject: 'ParamSolutions.inc',
        // text: `Hello from PlanStreamer. You Invite by your Friend (` + data.fname + ` ` + data.lname + `)  Check this Link:  http://www.clientstreamer.com/advisor/loginbyid/` + data.id + ``
        text: `Name is: `+data.name+`
        Subject: `+data.projectType+`
        Email Id: `+data.emailid+`
        Contact Number: `+data.contact+`
        Message: `+data.message+``
    };
    console.log("between")
    transporter.sendMail(mailOptions, function (error, info) {
        if (error) {
            console.log(error);
            return res.status(500).json(err);
        } else {
            console.log('Email sent: ' + info.response);
            return res.status(200).json({ message: "Succesfully Registered" });
        }
    });
    console.log("after")
    // return res.status(200).json({ message: "Successfully Loged In" });
});
// return res.status(500).json(err, { server: "server down" });
// });








module.exports = router;