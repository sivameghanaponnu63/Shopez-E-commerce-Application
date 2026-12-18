import Product from '../models/Product.js';
import StockMovement from '../models/StockMovement.js';
const slugify=s=>s.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
export const listProducts=async(req,res)=>{
 const {search,category,trending,offers}=req.query; const q={isActive:true};
 if(search)q.$text={$search:search}; if(category)q.category=category;
 if(trending==='true')q.isTrending=true;if(offers==='true')q.isSpecialOffer=true;
 const products=await Product.find(q).populate('category','name').populate('seller','name').sort({createdAt:-1});
 res.json({products});
};
export const getProduct=async(req,res)=>{const p=await Product.findById(req.params.id).populate('category').populate('seller','name');if(!p)return res.status(404).json({message:'Product not found'});res.json({product:p});};
export const createProduct=async(req,res)=>{
 const data={...req.body,seller:req.user._id,slug:slugify(req.body.name),images:req.files?.map(f=>`/uploads/${f.filename}`)||[]};
 const product=await Product.create(data);res.status(201).json({product});
};
export const updateProduct=async(req,res)=>{
 const p=await Product.findOne({_id:req.params.id,seller:req.user._id});if(!p)return res.status(404).json({message:'Product not found'});
 Object.assign(p,req.body);if(req.body.name)p.slug=slugify(req.body.name);if(req.files?.length)p.images=req.files.map(f=>`/uploads/${f.filename}`);
 await p.save();res.json({product:p});
};
export const deleteProduct=async(req,res)=>{
 const p=await Product.findOneAndUpdate({_id:req.params.id,seller:req.user._id},{isActive:false},{new:true});
 if(!p)return res.status(404).json({message:'Product not found'});res.json({message:'Product archived'});
};
export const myProducts=async(req,res)=>res.json({products:await Product.find({seller:req.user._id}).sort({createdAt:-1})});
export const restock=async(req,res)=>{
 const {quantity,reason}=req.body;const n=Number(quantity);if(!Number.isInteger(n)||n<1)return res.status(400).json({message:'Quantity must be a positive integer'});
 const p=await Product.findOneAndUpdate({_id:req.params.id,seller:req.user._id},{$inc:{stock:n}},{new:true});
 if(!p)return res.status(404).json({message:'Product not found'});
 await StockMovement.create({product:p._id,seller:req.user._id,type:'IN',quantity:n,reason:reason||'Manual restock'});
 res.json({product:p});
};
