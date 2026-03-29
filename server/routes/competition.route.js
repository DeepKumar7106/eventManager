import { Router } from "express";
import { getAllCompetions, createCompetition } from "../controllers/competition.controller.js";

const router = Router()

router.route('/').get(getAllCompetions)
router.route('/add').post(createCompetition)

export default router
