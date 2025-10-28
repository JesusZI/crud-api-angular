import { Router } from 'express';

import usersController from '../controllers/usersController';


class UsersRoutes{

public router: Router = Router();


constructor() {

 this.config();
}

config(){

this.router.get('/', usersController.list);
        this.router.get('/:IdUser', usersController.getOne);
      
}



}
const usersRoutes = new UsersRoutes();
export default usersRoutes.router;