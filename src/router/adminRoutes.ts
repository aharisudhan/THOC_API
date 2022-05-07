import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const adminRouter = Router();


adminRouter.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

adminRouter.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

adminRouter.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

adminRouter.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default adminRouter;