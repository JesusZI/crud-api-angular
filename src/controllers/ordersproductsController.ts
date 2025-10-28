import { Request, Response } from 'express';


import pool from '../database';
/*Controlador para gestionar las consultas con la base de datos*/
class OrdersProductsController {
/*Mostrar en listado todos los registros de los productos*/
    public async list(req: Request, res: Response): Promise<void> {
        const ordersproducts = await pool.query('SELECT * FROM ordersproducts');
        res.json(ordersproducts);
    }
/*Mostrar un registro en especifico*/
    public async getOne(req: Request, res: Response): Promise<any> {
        const { IdOrdersProducts } = req.params;
        const ordersproducts = await pool.query('SELECT * FROM ordersproducts WHERE IdOrdersProducts = ?', [IdOrdersProducts]);
        console.log(ordersproducts.length);
        if (ordersproducts.length > 0) {
            return res.json(ordersproducts[0]);
        }
        res.status(404).json({ text: "The ordersproducts doesn't exits" });
    }
/*Crear un registro*/

    public async create(req: Request, res: Response): Promise<void> {
        const result = await pool.query('INSERT INTO ordersproducts set ?', [req.body]);
        res.json({ message: 'ordersproducts Saved' });
    }
/*Actualizar un registro*/
    public async update(req: Request, res: Response): Promise<void> {
        const { IdOrdersProducts } = req.params;
        const oldOrderProduct = req.body;
        await pool.query('UPDATE ordersproducts set ? WHERE IdOrdersProducts = ?', [req.body, IdOrdersProducts]);
        res.json({ message: "The ordersproducts was Updated" });
    }
/*Borrar un registro de Ordenes junto con los productos relacionados a dichas oerdenes*/

    public async delete(req: Request, res: Response): Promise<void> {
        const { IdOrdersProducts } = req.params;
        await pool.query('DELETE FROM ordersproducts WHERE IdOrdersProducts = ?', [IdOrdersProducts]);
        res.json({ message: "The ordersproducts was deleted" });
    }
}

const ordersproductsController = new OrdersProductsController;
export default ordersproductsController;