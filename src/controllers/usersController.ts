import { Request, Response } from 'express';


import pool from '../database';
/*Controlador para gestionar las consultas con la base de datos*/
class UsersController {
/*Mostrar en listado todos los registros de los usuarios*/
    public async list(req: Request, res: Response): Promise<void> {
        const users = await pool.query('SELECT * FROM users');
        res.json(users);
    }
/*Mostrar un registro en especifico*/
    public async getOne(req: Request, res: Response): Promise<any> {
        const { IdUser } = req.params;
        const users = await pool.query('SELECT * FROM users WHERE IdUser = ?', [IdUser]);
        console.log(users.length);
        if (users.length > 0) {
            return res.json(users[0]);
        }
        res.status(404).json({ text: "The User doesn't exits" });
    }
   
}

const usersController = new UsersController;
export default usersController;