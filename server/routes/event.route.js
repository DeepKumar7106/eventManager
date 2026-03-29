//import required resources such as controllers, modules
import express from 'express'
import { getAllEvent, createEvent } from '../controllers/event.controller.js'

// create router object to assign routes
const router = express.Router()

//defining routes using short hand definition
router.route('/').get(getAllEvent)
router.route('/create').post(createEvent)

//exporting the routes for setup in index.js
export default router
