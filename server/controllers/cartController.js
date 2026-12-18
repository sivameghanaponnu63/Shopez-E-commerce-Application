import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Wishlist from '../models/Wishlist.js';
export const getCart=async(req,res)=>{const cart=await Cart.findOne({user:req.user._id}).populate('items.product');res.json({cart:cart||{items:[]}});};
export const addCart=async(req,res)=>{
 const {productId,quantity=1,selectedSize,selectedColor}=req.body;const p=await Product.findById(productId);
 if(!p||!p.isActive)return res.status(404).json({message:'Product unavailable'});
 if(quantity<1||quantity>p.stock)return res.status(400).json({message:'Requested quantity unavailable'});
 let cart=await Cart.findOne({user:req.user._id});if(!cart)cart=await Cart.create({user:req.user._id,items:[]});
 const item=cart.items.find(i=>i.product.toString()===productId&&i.selectedSize===selectedSize&&i.selectedColor===selectedColor);
 if(item)item.quantity+=Number(quantity);else cart.items.push({product:productId,quantity:Number(quantity),selectedSize,selectedColor});
 await cart.save();await cart.populate('items.product');res.json({cart});
};
export const updateCart=async(req,res)=>{
 const cart=await Cart.findOne({user:req.user._id});if(!cart)return res.status(404).json({message:'Cart not found'});
 const item=cart.items.id(req.params.itemId);if(!item)return res.status(404).json({message:'Item not found'});
 if(Number(req.body.quantity)<1)return res.status(400).json({message:'Quantity must be at least one'});
 const p=await Product.findById(item.product);if(req.body.quantity>p.stock)return res.status(400).json({message:'Insufficient stock'});
 item.quantity=Number(req.body.quantity);await cart.save();await cart.populate('items.product');res.json({cart});
};
export const removeCart=async(req,res)=>{const c=await Cart.findOne({user:req.user._id});if(c){c.items=c.items.filter(i=>i._id.toString()!==req.params.itemId);await c.save();}res.json({message:'Removed'});};
export const getWishlist=async(req,res)=>{const w=await Wishlist.findOne({user:req.user._id}).populate('products');res.json({wishlist:w||{products:[]}});};
export const toggleWishlist=async(req,res)=>{
 let w=await Wishlist.findOne({user:req.user._id});if(!w)w=await Wishlist.create({user:req.user._id,products:[]});
 const id=req.body.productId;if(w.products.some(p=>p.toString()===id))w.products=w.products.filter(p=>p.toString()!==id);else w.products.push(id);
 await w.save();await w.populate('products');res.json({wishlist:w});
};
