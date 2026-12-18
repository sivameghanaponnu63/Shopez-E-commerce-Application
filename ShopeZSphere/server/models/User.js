import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const addressSchema = new mongoose.Schema({
  fullName:String, phone:String, addressLine:String, city:String, district:String,
  state:String, postalCode:String, isDefault:{type:Boolean,default:false}
},{_id:true});

const userSchema = new mongoose.Schema({
  name:{type:String,required:true,trim:true},
  username:{type:String,unique:true,sparse:true,lowercase:true,trim:true},
  email:{type:String,unique:true,sparse:true,lowercase:true,trim:true},
  phone:{type:String,unique:true,sparse:true,trim:true},
  password:{type:String,required:true,select:false},
  role:{type:String,enum:['customer','seller','delivery','admin'],default:'customer'},
  addresses:[addressSchema],
  isBlocked:{type:Boolean,default:false},
  commissionRate:{type:Number,default:10}
},{timestamps:true});

userSchema.pre('save',async function(next){
  if(!this.isModified('password')) return next();
  this.password=await bcrypt.hash(this.password,12); next();
});
userSchema.methods.comparePassword=function(value){return bcrypt.compare(value,this.password);};
export default mongoose.model('User',userSchema);
