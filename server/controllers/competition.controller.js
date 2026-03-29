import { Competition } from "../models/competition.js";
import { Event } from "../models/events.js";

const createCompetition = async (req, res) => {
    try {
        const { eventId, name, description, capacity, currentCapacity, participantList } = req.body
        
        const parentEvent = await Event.find({eventId:eventId})
        if (!parentEvent) {
            return res.status(404).json({ message: "Parent Event not found!" })
        }

        const newCompetion = new Competition({
            eventId,
            name,
            description,
            capacity,
            currentCapacity,
            participantList
        })
    
        const savedCompetition = await newCompetion.save()
    
        res.status(201).json(savedCompetition)
        
    } catch (error) {
        res.status(500).json({message:"Internal server error", error:error.message})
    }
}

const getAllCompetions = async (req, res) => {
    try {
        const {eventId}= req.query
        let query = {}
        if(eventId) {
            query = {event_id: eventId}
        }

        const competitions = await Competition.find(query)
        res.status(200).json({message:"Successfully fetched the data", body: competitions})
    } catch (error) {
        res.status(500).json({message:"Error fetching data!!", error:error.message})    
    }
}

export {
    createCompetition,
    getAllCompetions
}