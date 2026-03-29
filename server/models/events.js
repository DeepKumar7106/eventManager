import mongoose from 'mongoose'

const eventOrgSchema = mongoose.Schema({
    name:{type:String},
    contact:{type:Number}
})

const descriptionSchema = mongoose.Schema({
    details: {type: String},
    guidelines: [{type:String}],
    eventCoOrdinator: [eventOrgSchema]
})

const eventSchema = mongoose.Schema({
    name:{
        type:String, 
        required:true,
        trim:true
    },
    description: descriptionSchema,
    deadline:{
        type:Date, 
        required:true
    },
    totalParticipants:{
        type:Number, 
        required:true, 
        default:0
    }
})

const Event = mongoose.model('Event', eventSchema)
export {Event}