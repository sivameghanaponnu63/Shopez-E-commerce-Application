import 'dotenv/config';import mongoose from 'mongoose';import User from './models/User.js';import Category from './models/Category.js';import Product from './models/Product.js';
await mongoose.connect(process.env.MONGO_URI);
await Promise.all([User.deleteMany({}),Category.deleteMany({}),Product.deleteMany({})]);
const accounts=[
 {name:'ShopeZSphere Admin',username:'admin',email:'admin@shopezsphere.com',phone:'9000000001',password:'ChangeMe_Admin_123!',role:'admin'},
 {name:'Demo Seller',username:'seller',email:'seller@shopezsphere.com',phone:'9000000002',password:'ChangeMe_Seller_123!',role:'seller'},
 {name:'Demo Customer',username:'customer',email:'customer@shopezsphere.com',phone:'9000000003',password:'ChangeMe_Customer_123!',role:'customer'},
 {name:'Demo Delivery',username:'delivery',email:'delivery@shopezsphere.com',phone:'9000000004',password:'ChangeMe_Delivery_123!',role:'delivery'}
];
const users=await User.create(accounts);
const cats=await Category.create(['Fashion','Electronics','Footwear','Home & Living','Beauty','Sports','Accessories'].map(n=>({name:n,slug:n.toLowerCase().replace(/[^a-z0-9]+/g,'-')})));
await Product.create([
 {seller:users[1]._id,category:cats[0]._id,name:'Classic Cotton T-Shirt',slug:'classic-cotton-tshirt',description:'Comfortable everyday cotton T-shirt.',price:499,stock:40,sku:'SZ-FASH-001'},
 {seller:users[1]._id,category:cats[2]._id,name:'Everyday Running Shoes',slug:'everyday-running-shoes',description:'Lightweight shoes for daily use.',price:1499,stock:25,sku:'SZ-SHOE-001'},
 {seller:users[1]._id,category:cats[1]._id,name:'Wireless Headphones',slug:'wireless-headphones',description:'Wireless headphones for music and calls.',price:1999,stock:18,sku:'SZ-ELEC-001'}
]);
console.log('Seed completed. Change demo passwords before production.');await mongoose.disconnect();
