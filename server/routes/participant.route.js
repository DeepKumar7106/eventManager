import { Router } from "express";
import {getAllParticipants,getAllParticipantsForCompetition,createParticipant} from '../controllers/participant.controller.js'


const router = Router()

router.route('/get').get(getAllParticipants)
router.route('/list/:competitionId').get(getAllParticipantsForCompetition)
router.route('/enroll').post(createParticipant)

export default router