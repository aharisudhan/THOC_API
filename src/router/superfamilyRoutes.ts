import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const superfamilyRoutes = Router();


superfamilyRoutes.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

superfamilyRoutes.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

superfamilyRoutes.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

superfamilyRoutes.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default superfamilyRoutes;