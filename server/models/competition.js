import mongoose from 'mongoose'

 
const competitionSchema = mongoose.Schema(
    {
        eventId : {
            type: mongoose.Schema.Types.ObjectId, 
            ref: 'Event', 
            required: true
        },
        name:{
            type:String, 
            required:true
        },
        description:{
            type:String, 
            required:true
        },
        capacity: {
            type:Number, 
            default:1
        },
        currentCapacity: {
            type:Number, 
            default:0},
        participantList: [{
            type:String
        }]
    }
)

const Competition = mongoose.model('Competition', competitionSchema)
export {Competition}