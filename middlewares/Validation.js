const joi=require("joi");

const signupvalidation= (req,res,next)=>{
    const Schema = joi.object({
        name: joi.string().min(3).max(30).required(),
        email: joi.string().email().required(),
        password: joi.string().min(5).max(30).required()
    });

    const{error}= Schema.validate(req.body);
    if(error){
        return res.status(400).json({
            message:"Bad request",
            error: error.details[0].message,
        })
    }
    next();
}

const loginvalidation= (req,res,next)=>{
    const Schema = joi.object({
        email: joi.string().email().required(),
        password: joi.string().min(3).max(30).required()
    });

    const{error}= Schema.validate(req.body);
    if(error){
        return res.status(400).json({
            message:"Bad request",
             error: error.details[0].message
        })
    }
    next();
}

module.exports={
    signupvalidation,
    loginvalidation
}