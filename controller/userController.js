// import plainToHash from "../common/common.js";
import User from "../model/user.js";
import jwt from "jsonwebtoken";

const signUp = async(req,res)=>{
    const {name,e_mail,password} = req.body;
    const emailExist = await User.findOne({e_mail})
    console.log(emailExist)

    if(emailExist){
        return res.json({
            success:false,
            message:"email already exist"
        })
    }

    await User.create({
        name,e_mail,password
        // password:plainToHash(password)
    })
    .then(res.json({
        success:true,
        message:"signup successfully"
    }))
    .catch((err)=>console.log(err))


}

 const login = async(req,res)=>{
    const {e_mail,password} = req.body;
    const emailExist = await User.findOne({e_mail})
    // console.log(emailExist)

    if((emailExist.password !== password)){
        return res.json({
            success:false,
            message:"password not matched"
        })
    }

    if(!emailExist){
        return res.json({
            success:false,
            message:"please signup first"
        })
    }



    const token = jwt.sign({e_mail:emailExist.e_mail},process.env.secret_key)

    if(emailExist){
        return res.json({
            success: true,
            message :"login succesfull",
            data:{
                e_mail,
                token
            }
        })
    }
 }

export  {signUp,login}