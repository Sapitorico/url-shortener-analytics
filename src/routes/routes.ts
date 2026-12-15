import { Router } from "express";
import SortenController from "./controllers/sorten.controller.ts";

const router = Router();
const sortenController = new SortenController();

router.post("/shorten", sortenController.shorten);

export default router;