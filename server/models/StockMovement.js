import mongoose from 'mongoose';
export default mongoose.model('StockMovement',new mongoose.Schema({
 product:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true},
 seller:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
 type:{type:String,enum:['IN','OUT','ADJUSTMENT'],required:true},
 quantity:{type:Number,required:true},reason:String,reference:String
},{timestamps:true}));
