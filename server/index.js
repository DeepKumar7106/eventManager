import dotenv from 'dotenv' // very important!!, imports the .env variables
import express from 'express'
import cors from 'cors'
import {connectDB} from './config/db.js'
import eventRoute from './routes/event.route.js'
import competitonRoute from './routes/competition.route.js'
import participantRoute from './routes/participant.route.js'

dotenv.config({
    path: '.env'
})

connectDB()

const app = express()
app.use(cors())
app.use(express.json())
app.use('/api/events', eventRoute)
app.use('/api/competitions', competitonRoute)
app.use('/api/participant', participantRoute)

app.get('/', (req,res) => {
    res.status(200).send('Home Page is connected')
})

const PORT = process.env.PORT
app.listen(PORT, () => {console.log(`Server is running at ${PORT}....`)})