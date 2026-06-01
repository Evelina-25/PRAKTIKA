import {Router} from "express";

import bedRouter from "./Patients/BedRouter.js";



const router = new Router();

router.use("/beds", bedRouter);

export default router;