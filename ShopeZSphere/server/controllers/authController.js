import User from '../models/User.js';
import {signToken} from '../utils/token.js';

export const register=async(req,res)=>{
 const {name,username,email,phone,password}=req.body;
 if(!name||!password||(!email&&!phone&&!username))return res.status(400).json({message:'Name, password and an email, phone or username are required'});
 if(req.body.role==='admin')return res.status(403).json({message:'Admin self-registration is disabled'});
 const user=await User.create({name,username,email,phone,password,role:'customer'});
 res.status(201).json({token:signToken(user._id),user:{id:user._id,name:user.name,role:user.role,email:user.email}});
};
export const login=async(req,res)=>{
 const {identifier,password}=req.body;
 const user=await User.findOne({$or:[{email:identifier?.toLowerCase()},{username:identifier?.toLowerCase()},{phone:identifier}]}).select('+password');
 if(!user||user.isBlocked||!(await user.comparePassword(password||'')))return res.status(401).json({message:'Invalid credentials'});
 res.json({token:signToken(user._id),user:{id:user._id,name:user.name,role:user.role,email:user.email}});
};
export const me=async(req,res)=>res.json({user:{id:req.user._id,name:req.user.name,role:req.user.role,email:req.user.email,phone:req.user.phone,addresses:req.user.addresses}});
