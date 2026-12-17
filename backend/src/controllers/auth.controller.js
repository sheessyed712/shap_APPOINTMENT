import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.models.js";


export const register =async(req,res)=>{
    try{
        const {full_name,email,password,phone}=req.body;

    const existingUser=await User.findOne({
        where:{
            email:email
        }
    })
    if(existingUser){
        return res.status(400).json({
            message:"User already exists"
        })
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=await User.create({
        id,
        full_name,
        email,
        role,
        phone
    })
    return res.status(201).json({
        message:"User registered successfully",
        user:newUser
    })

    }catch(err){
        console.error(err);
        return res.status(500).json({
            message:"Internal server error"
        })
    }
}

export const login=async (req,res)=>{
    
    try{
const {email,password}=req.body;
     
    const user=await User.findOne({
        where:{email}
    })
    if(!user){
        return res.status(404).json({
            message:"User not found"
        })
    }
    const isMatch=await bcrypt.compare(password,user.password_hash);
    if(!isMatch){
        return res.status(400).json({
            message:"Invalid credentials"
        })
    }
    const token= jwt.sign({
       id:user.id,
       role:user.role
    },process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    )

    return res.status(200).json({
        message:"Login successful",
        token
    })}
    catch(err){
        console.error(err);
        return res.status(500).json({
            message:"Internal server error"
        })      
    }
    
}