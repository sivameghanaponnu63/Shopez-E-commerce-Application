import mongoose from 'mongoose';
const productSchema=new mongoose.Schema({
  seller:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
  category:{type:mongoose.Schema.Types.ObjectId,ref:'Category',required:true},
  name:{type:String,required:true,trim:true},slug:{type:String,required:true,unique:true},
  description:{type:String,required:true},price:{type:Number,required:true,min:0},
  compareAtPrice:{type:Number,min:0},stock:{type:Number,default:0,min:0},
  images:[String],sizes:[String],colors:[String],sku:{type:String,unique:true,sparse:true},
  isActive:{type:Boolean,default:true},isTrending:{type:Boolean,default:false},
  isSpecialOffer:{type:Boolean,default:false},averageRating:{type:Number,default:0},reviewCount:{type:Number,default:0}
},{timestamps:true});
productSchema.index({name:'text',description:'text'});
export default mongoose.model('Product',productSchema);
