import User from '../models/User.js';
import Category from '../models/Category.js';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
export const users=async(req,res)=>res.json({users:await User.find().select('-password').sort({createdAt:-1})});
export const updateUser=async(req,res)=>{
 const u=await User.findById(req.params.id);if(!u)return res.status(404).json({message:'User not found'});
 if(u.role==='admin'&&req.body.isBlocked===true)return res.status(400).json({message:'Cannot block this admin through this endpoint'});
 if(typeof req.body.isBlocked==='boolean')u.isBlocked=req.body.isBlocked;
 if(Number.isFinite(Number(req.body.commissionRate)))u.commissionRate=Math.min(100,Math.max(0,Number(req.body.commissionRate)));
 await u.save();res.json({user:u});
};
export const categories=async(req,res)=>res.json({categories:await Category.find().sort({name:1})});
export const createCategory=async(req,res)=>{const name=req.body.name;if(!name)return res.status(400).json({message:'Name required'});const slug=name.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-');res.status(201).json({category:await Category.create({name,slug,description:req.body.description})});};
export const dashboard=async(req,res)=>{
 const [users,products,orders,revenue,lowStock]=await Promise.all([
  User.countDocuments(),Product.countDocuments({isActive:true}),Order.countDocuments(),
  Order.aggregate([{$match:{paymentStatus:'PAID'}},{$group:{_id:null,total:{$sum:'$total'}}}]),
  Product.countDocuments({stock:{$lte:5},isActive:true})
 ]);
 res.json({stats:{users,products,orders,revenue:revenue[0]?.total||0,lowStock}});
};
