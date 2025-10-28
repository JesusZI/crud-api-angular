import { Router } from 'express';

import ordersproductsController from '../controllers/ordersproductsController';


class OrdersProductsRoutes{

public router: Router = Router();


constructor() {

 this.config();
}

config(){

this.router.get('/', ordersproductsController.list);
        this.router.get('/:IdOrdersProducts', ordersproductsController.getOne);
       this.router.post('/', ordersproductsController.create);
       this.router.put('/:IdOrdersProducts', ordersproductsController.update);
     this.router.delete('/:IdOrdersProducts', ordersproductsController.delete);



}



}
const ordersproductsRoutes = new OrdersProductsRoutes();
export default ordersproductsRoutes.router;