import { Request, Response } from 'express';


import pool from '../database';
/*Controlador para gestionar las consultas con la base de datos*/
class OrdersController {
/*Mostrar en listado todos los registros de las ordenes*/
    public async list(req: Request, res: Response): Promise<void> {
        const orders = await pool.query('SELECT * FROM orders');
        res.json(orders);
    }
/*Mostrar un registro en especifico*/
    public async getOne(req: Request, res: Response): Promise<any> {
        const { IdOrder } = req.params;
        const orders = await pool.query('SELECT * FROM orders WHERE IdOrder = ?', [IdOrder]);
        console.log(orders.length);
        if (orders.length > 0) {
            return res.json(orders[0]);
        }
        res.status(404).json({ text: "The Order doesn't exits" });
    }
/*Crear una orden*/
    public async create(req: Request, res: Response): Promise<void> {
        const result = await pool.query('INSERT INTO orders set ?', [req.body]);
        res.json({ message: 'Order Saved' });
    }
/*Actualizar una orden*/
    public async update(req: Request, res: Response): Promise<void> {
        const { IdOrder } = req.params;
        const oldOrder = req.body;
        await pool.query('UPDATE orders set ? WHERE IdOrder = ?', [req.body, IdOrder]);
        res.json({ message: "The Order was Updated" });
    }
/*Borrar un registro de Ordenes junto con los productos relacionados a dichas oerdenes*/
    public async delete(req: Request, res: Response): Promise<void> {
        const { IdOrder } = req.params;
        await pool.query('DELETE orders, ordersproducts FROM orders INNER JOIN ordersproducts ON orders.IdOrder = ordersproducts.IdOrder WHERE orders.IdOrder = ?', [IdOrder]);
        res.json({ message: "The Order and Products  was deleted" });
    }
} 

const ordersController = new OrdersController;
export default ordersController;