import Router from "express";
import BedController from "./BedController.js";

const router = new Router();

router.get("/", BedController.getAll);
router.post("/filter", BedController.filter);
router.post("/", BedController.create);
export default router;