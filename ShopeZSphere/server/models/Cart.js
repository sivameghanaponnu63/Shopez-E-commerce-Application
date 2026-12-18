import mongoose from 'mongoose';
export default mongoose.model('Cart',new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,unique:true},
  items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},quantity:{type:Number,min:1,default:1},selectedSize:String,selectedColor:String}]
},{timestamps:true}));
