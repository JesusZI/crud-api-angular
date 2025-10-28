import { Router } from 'express';

import ordersController from '../controllers/ordersController';


class OrdersRoutes{

public router: Router = Router();


constructor() {

 this.config();
}

config(){

this.router.get('/', ordersController.list);
        this.router.get('/:IdOrder', ordersController.getOne);
       this.router.post('/', ordersController.create);
       this.router.put('/:IdOrder', ordersController.update);
     this.router.delete('/:IdOrder', ordersController.delete);



}



}
const ordersRoutes = new OrdersRoutes();
export default ordersRoutes.router;