const { signup, login } = require("../controllers/AuthController");
const { signupvalidation, loginvalidation } = require("../middlewares/Validation");

const router=require("express").Router();



router.post("/login",loginvalidation,login)
router.post("/signup",signupvalidation,signup)

module.exports=router;