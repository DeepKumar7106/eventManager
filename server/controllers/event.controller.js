import mongoose from "mongoose";
import { Event } from "../models/events.js";

const createEvent = async (req,res) => {
    try {
        //gathering all the instances from the frontend
        const { name, description, deadline, totalParticipants } = req.body
        //creating a new query to fill 
        const newEvent = new Event({
            name,
            description,
            deadline,
            totalParticipants
        })

        //saving the newEvent
        const savedEvent = await newEvent.save()
        res.status(201).json(savedEvent) //sending created successfully msg and data too
    } catch (error) {
        res.status(500).json({message: "Internal server error!", error: error.message})
    }
} 

const getAllEvent = async (req, res) => {
    try {
        //fetching all the details of the event
        const events =  await Event.find()
        res.status(200).json(events)
    } catch (error) {
        res.status(500).json({message:"Error fetching data!!", error:error.message})
    }
}

export {
    createEvent,
    getAllEvent
}
