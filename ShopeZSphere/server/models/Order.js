import mongoose from 'mongoose';
const itemSchema=new mongoose.Schema({
 product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},seller:{type:mongoose.Schema.Types.ObjectId,ref:'User'},
 name:String,image:String,price:Number,quantity:Number,selectedSize:String,selectedColor:String
});
export default mongoose.model('Order',new mongoose.Schema({
 orderNumber:{type:String,unique:true},customer:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 items:[itemSchema],shippingAddress:{type:Object,required:true},subtotal:Number,deliveryFee:{type:Number,default:0},
 total:Number,paymentMethod:{type:String,enum:['COD','UPI','PHONEPE'],default:'COD'},
 paymentStatus:{type:String,enum:['PENDING','PAID','FAILED'],default:'PENDING'},
 transactionId:String,status:{type:String,enum:['PLACED','CONFIRMED','PACKED','SHIPPED','OUT_FOR_DELIVERY','DELIVERED','CANCELLED','RETURN_REQUESTED','RETURNED'],default:'PLACED'},
 deliveryPartner:{type:mongoose.Schema.Types.ObjectId,ref:'User'},deliveryOtp:String,deliveredAt:Date
},{timestamps:true}));
