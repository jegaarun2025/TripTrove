const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('./schema/userschema');
const tripModel = require('./schema/tripschema');

//CREATING SERVER
const app=express();
app.use(express.json());

//REGISTER
app.post('/register',async(req,res)=>{
    let userCred = req.body;
try{
   bcrypt.hash(userCred.password,10,async(err,hpass)=>{
   if(hpass){
     userCred.password = hpass;
     let data =  await userModel.create(userCred)
     res.status(201).send({"message":"User Created Succesfully"})
   }
   })
}
catch(err){
    console.log(err)
}
})

//LOGIN
app.post('/login',async(req,res)=>{
    let userCred = req.body;
    try{
        let data = await  userModel.findOne({email:userCred.email})
        if(!data){
            res.send({"message":"User Not Found"})
        }
        else{
            bcrypt.compare(userCred.password,data.password,(err,sucess)=>{
                if(sucess){
                    jwt.sign(userCred.email,"target@907",(err,token)=>{
                        if(token)
                        {
                            res.send({"message":"User Login Sucess","token":token})
                        }
                    })
                }
                else{
                   res.send({"message":"incorrect password"})
                }
            })
        }
    }
    catch(err){
        console.log(err)
    }
})

//TRIPS
app.get('/trip', async(req,res)=>{
    try{
        let data = await tripModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err)
    }
})


//CONNECTING TO DATABASE
mongoose.connect("mongodb://localhost:27017/triptrove")
.then(()=>{
    console.log("Connected to Database");
})
.catch((err)=>{
    console.log(err);
})

//PORT
app.listen(4000,()=>{
    console.log("Server is running on the port 4000");
})