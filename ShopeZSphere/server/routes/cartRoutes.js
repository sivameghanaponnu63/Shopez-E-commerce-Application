import {Router} from 'express';import {protect} from '../middleware/auth.js';import * as c from '../controllers/cartController.js';
const r=Router();r.use(protect);r.get('/',c.getCart);r.post('/items',c.addCart);r.patch('/items/:itemId',c.updateCart);r.delete('/items/:itemId',c.removeCart);r.get('/wishlist',c.getWishlist);r.post('/wishlist',c.toggleWishlist);export default r;
