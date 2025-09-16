const USermodel = require("../models/User");
const bcrypt= require("bcrypt");
const jwt = require("jsonwebtoken");


const signup= async(req,res)=>{
    try{
        const {name,email,password}= req.body;
        const user= await USermodel.findOne({email});
        if(user){
            return res.json({
                message:"Email already registered",
                success:false
            })
        }
        const userModel= new USermodel({name,email,password});
        userModel.password= await bcrypt.hash(password,10);
        await userModel.save();
        res.status(201).json({
            message:"Signed Up",
            success:true,
        })
    }
    catch(err){
           res.status(500).json({
            message:"Internal Server error",
            success:false,

    })
}
}

const login= async(req,res)=>{
    try{
        const {email,password}= req.body;
        const user= await USermodel.findOne({email});
        if(!user){
            return res.status(403).json({
                message:"Cant find user of entered email",
                success:false
            })
        }
        const isPassEqual= await bcrypt.compare(password,user.password)
        if(!isPassEqual){
             return res.status(403).json({
                message:"Incorrect password",
                success:false
            })
        }
               const jwtToke= jwt.sign({
                email: user.email,
                _id: user._id,},
                process.env.JWT_SECRET,
                {expiresIn:'24h'})
                
        res.status(200).json({
            message:"Logged in ",
            success:true,
            jwtToke,
            email,
            name: user.name
        })
    }
    catch(err){
           res.status(500).json({
            message:"Internal Server error",
            success:false,

    })
}
}
module.exports={signup,login};