import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const sectionRoutes = Router();


sectionRoutes.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

sectionRoutes.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

sectionRoutes.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

sectionRoutes.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default sectionRoutes;