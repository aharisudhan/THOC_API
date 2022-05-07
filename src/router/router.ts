import { Router, Request, Response } from "express";
import MySQL from '../database/mysql';
import userRoutes from './userRoutes';
import adminRoutes from './adminRoutes';
import superkingdomRoutes from './superkingdomRoutes';
import kingdomRoutes from './kingdomRoutes';
import phylumRoutes from './phylumRoutes';
import subphylumRoutes from './subphylumRoutes';
import classRoutes from './classRoutes';
import orderRoutes from './orderRoutes';
import infraorderRoutes from './infraorderRoutes';
import sectionRoutes from './sectionRoutes';
import subsectionRoutes from './subsectionRoutes';
import superfamilyRoutes from './superfamilyRoutes';
import familyRoutes from './familyRoutes';
import subfamilyRoutes from './subfamilyRoutes';
import genusRoutes from './genusRoutes';
import speciesRoutes from './speciesRoutes';
import crabRoutes from './crabRoutes';

const router = Router();
router.use("/api/v1/user", userRoutes);
router.use("/api/v1/admin", adminRoutes);
router.use("/api/v1/admin", adminRoutes);
router.use("/api/v1/superkingdom", superkingdomRoutes);
router.use("/api/v1/kingdom", kingdomRoutes);
router.use("/api/v1/phylum", phylumRoutes);
router.use("/api/v1/subphylum", subphylumRoutes);
router.use("/api/v1/class", classRoutes);
router.use("/api/v1/order", orderRoutes);
router.use("/api/v1/infraorder", infraorderRoutes);
router.use("/api/v1/section", sectionRoutes);
router.use("/api/v1/subsection", subsectionRoutes);
router.use("/api/v1/superfamily", superfamilyRoutes);
router.use("/api/v1/family", familyRoutes);
router.use("/api/v1/subfamily", subfamilyRoutes);
router.use("/api/v1/genus", genusRoutes);
router.use("/api/v1/species", speciesRoutes);
router.use("/api/v1/crab", crabRoutes);

router.get('/', (req:Request, res:Response) => {
    res.json({
                ok: true,
                data: "welcome to thoc"
            });
});


export default router;