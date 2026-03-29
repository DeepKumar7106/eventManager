import { Competition } from "../models/competition.js";
import { Participant } from "../models/participant.js";

const createParticipant = async (req, res) => {
    try {
        const { name, className, rollNo, phone, competitionId } = req.body
        
        const existingParticipant = await Participant.findOne({
            rollNo:rollNo,
            competitionId:competitionId
        })

        if(existingParticipant) {
            return res.status(400).json({message:"You have already enrolled!"})
        }

        const updateCompetition = await Competition.findOneAndUpdate({
            _id: competitionId,
            $expr: {$lt : ["$currentCapacity", "$capacity"]}
            }, { $inc : {currentCapacity: 1}}, 
            {new: true}
        ) 

        if(!updateCompetition) {
            return res.status(400).json({message:"Maximum capacity reached"})
        }

        const newParticipant = new Participant({
            name,
            className,
            rollNo,
            phone,
            competitionId
        })

        const savedParticipant = await newParticipant.save()
        res.status(201).json({message: "New participant enrolled",body: savedParticipant})
    } catch (error) {
        res.status(500).json({message:"Internal server error", error:error.message})
    }
}

const getAllParticipantsForCompetition = async (req, res) => {
    try {
        const { competitionId } = req.params

        const participants = await Participant.find({ competitionId: competitionId })

        if (!participants || participants.length === 0) {
            return res.status(404).json({ message: "No participants found for this competition." })
        }

        res.status(200).json({
            count: participants.length,
            body: participants
        })
        
    } catch (error) {
        res.status(500).json({message:"Error fetching data!!", error:error.message})           
    }
}

const getAllParticipants = async (req, res) => {
    try {
        const students = await Participant.find()
        if(!students){
            return res.status(404).json({message:"No participant have enrolled yet"})
        }
        res.status(200).json(students)
    } catch (error) {
        res.status(500).json({message:"Internal server error", error: error.message})
    }
}
 
export {
    createParticipant,
    getAllParticipantsForCompetition,
    getAllParticipants
}