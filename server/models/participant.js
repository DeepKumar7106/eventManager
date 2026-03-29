import mongoose from 'mongoose'

const participantSchema = mongoose.Schema({
    name:{
        type:String, 
        required:true
    },
    className:{
        type:String, 
        required:true
    },
    rollNo:{
        type:String, 
        required:true, 
        unique:true
    },
    phone:{
        type:String, 
        required:true
    },
    competitionId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Competition', 
        required:true
    }
})

const Participant = mongoose.model('Participant', participantSchema)
export {Participant}