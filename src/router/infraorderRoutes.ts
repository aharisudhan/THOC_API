import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const infraorderRoutes = Router();


infraorderRoutes.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

infraorderRoutes.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

infraorderRoutes.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

infraorderRoutes.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default infraorderRoutes;