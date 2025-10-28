import { Router } from 'express';

import { indexController } from '../controllers/indexController';

class IndexRoutes{

public router: Router = Router();


constructor() {

 this.config();
}

config(): void {
this.router.get('/', (req, res) => res.send('Usar las siguientes rutas:'+
'<br>'+
'http://localhost:3000/api/v1/ordersproducts'+
'<br>'+
'http://localhost:3000/api/v1/orders'+
'<br>'+
'http://localhost:3000/api/v1/users') );
}



}
const indexRoutes = new IndexRoutes();
export default indexRoutes.router;