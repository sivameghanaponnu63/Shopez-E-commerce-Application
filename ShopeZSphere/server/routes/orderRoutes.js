import {Router} from 'express';import {protect,authorize} from '../middleware/auth.js';import * as o from '../controllers/orderController.js';
const r=Router();r.post('/checkout',protect,authorize('customer'),o.checkout);r.get('/mine',protect,authorize('customer'),o.myOrders);
r.get('/seller',protect,authorize('seller'),o.sellerOrders);r.get('/delivery',protect,authorize('delivery'),o.deliveryOrders);
r.get('/',protect,authorize('admin'),o.allOrders);r.patch('/:id/status',protect,authorize('seller','admin'),o.updateStatus);
r.patch('/:id/assign',protect,authorize('admin'),o.assignDelivery);r.post('/:id/verify-delivery',protect,authorize('delivery'),o.verifyDelivery);r.post('/:id/return',protect,authorize('customer'),o.requestReturn);export default r;
