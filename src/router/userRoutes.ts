import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
const router = Router();


router.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get all"
            });
});

router.get('/:id', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "get one"
            });
});

router.put('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "update"
            });
});

router.post('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "add"
            });
});


export default router;