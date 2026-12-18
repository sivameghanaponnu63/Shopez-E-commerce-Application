import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import StockMovement from '../models/StockMovement.js';
import crypto from 'crypto';

export const checkout=async(req,res)=>{
 const {shippingAddress,paymentMethod='COD'}=req.body;
 if(!shippingAddress)return res.status(400).json({message:'Shipping address is required'});
 const cart=await Cart.findOne({user:req.user._id}).populate('items.product');
 if(!cart||!cart.items.length)return res.status(400).json({message:'Cart is empty'});
 const items=[];let subtotal=0;
 for(const i of cart.items){
  const p=await Product.findById(i.product._id);
  if(!p||p.stock<i.quantity)return res.status(400).json({message:`Insufficient stock for ${i.product.name}`});
  p.stock-=i.quantity;await p.save();
  await StockMovement.create({product:p._id,seller:p.seller,type:'OUT',quantity:i.quantity,reason:'Customer checkout'});
  items.push({product:p._id,seller:p.seller,name:p.name,image:p.images[0],price:p.price,quantity:i.quantity,selectedSize:i.selectedSize,selectedColor:i.selectedColor});
  subtotal+=p.price*i.quantity;
 }
 const order=await Order.create({
  orderNumber:`SZ-${Date.now()}`,customer:req.user._id,items,shippingAddress,subtotal,
  deliveryFee:subtotal>=999?0:49,total:subtotal+(subtotal>=999?0:49),
  paymentMethod,paymentStatus:paymentMethod==='COD'?'PENDING':'PAID',
  transactionId:paymentMethod==='COD'?undefined:`DEMO-${crypto.randomBytes(5).toString('hex').toUpperCase()}`,
  deliveryOtp:String(Math.floor(1000+Math.random()*9000))
 });
 cart.items=[];await cart.save();res.status(201).json({order});
};
export const myOrders=async(req,res)=>res.json({orders:await Order.find({customer:req.user._id}).populate('deliveryPartner','name phone').sort({createdAt:-1})});
export const sellerOrders=async(req,res)=>res.json({orders:await Order.find({'items.seller':req.user._id}).populate('customer','name phone').sort({createdAt:-1})});
export const allOrders=async(req,res)=>res.json({orders:await Order.find().populate('customer','name email').populate('deliveryPartner','name').sort({createdAt:-1})});
export const updateStatus=async(req,res)=>{
 const allowed=['CONFIRMED','PACKED','SHIPPED','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','RETURN_REQUESTED','RETURNED'];
 if(!allowed.includes(req.body.status))return res.status(400).json({message:'Invalid order status'});
 const o=await Order.findById(req.params.id);if(!o)return res.status(404).json({message:'Order not found'});
 if(req.user.role==='seller'&&!o.items.some(i=>i.seller.toString()===req.user._id.toString()))return res.status(403).json({message:'Not your order'});
 o.status=req.body.status;if(o.status==='DELIVERED')o.deliveredAt=new Date();await o.save();res.json({order:o});
};
export const assignDelivery=async(req,res)=>{
 const o=await Order.findByIdAndUpdate(req.params.id,{deliveryPartner:req.body.deliveryPartner,status:'SHIPPED'},{new:true});
 if(!o)return res.status(404).json({message:'Order not found'});res.json({order:o});
};
export const verifyDelivery=async(req,res)=>{
 const o=await Order.findOne({_id:req.params.id,deliveryPartner:req.user._id});
 if(!o)return res.status(404).json({message:'Assigned order not found'});
 if(o.deliveryOtp!==String(req.body.otp))return res.status(400).json({message:'Incorrect delivery OTP'});
 o.status='DELIVERED';o.deliveredAt=new Date();o.deliveryOtp=undefined;await o.save();res.json({order:o});
};
export const deliveryOrders=async(req,res)=>res.json({orders:await Order.find({deliveryPartner:req.user._id}).sort({createdAt:-1})});
export const requestReturn=async(req,res)=>{
 const o=await Order.findOne({_id:req.params.id,customer:req.user._id});
 if(!o)return res.status(404).json({message:'Order not found'});
 if(o.status!=='DELIVERED')return res.status(400).json({message:'Only delivered orders can be returned'});
 o.status='RETURN_REQUESTED';await o.save();res.json({order:o});
};
