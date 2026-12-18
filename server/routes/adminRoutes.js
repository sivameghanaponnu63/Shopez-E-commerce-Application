import {Router} from 'express';import {protect,authorize} from '../middleware/auth.js';import * as a from '../controllers/adminController.js';
const r=Router();r.use(protect,authorize('admin'));r.get('/dashboard',a.dashboard);r.get('/users',a.users);r.patch('/users/:id',a.updateUser);r.get('/categories',a.categories);r.post('/categories',a.createCategory);export default r;
