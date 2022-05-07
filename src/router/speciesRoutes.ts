import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const speciesRoutes = Router();


speciesRoutes.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

speciesRoutes.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

speciesRoutes.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

speciesRoutes.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default speciesRoutes;