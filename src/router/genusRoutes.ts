import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const genusRoutes = Router();


genusRoutes.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

genusRoutes.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

genusRoutes.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

genusRoutes.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default genusRoutes;