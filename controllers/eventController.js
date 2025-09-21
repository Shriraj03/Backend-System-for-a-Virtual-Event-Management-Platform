const eventmodel=require('../models/eventModel');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


//create event
const CreateEvents= async(req,res)=>{

    try{
        const { date, time, description } = req.body;
        if (!date || !time || !description ) {
          return res.status(400).json({ message: "Date, time, and description are required" });
        }
        const event= await eventmodel.create({ date, time, description, participant: [] });
        return res.status(200).json({
            message: "Event created successfully",
            event:event
          });
    }
    catch(err){
        return res.status(500).json({ message: "Server error", error: err.message });
    }

}
//update event
const UpdateEvent= async(req,res)=>{

    try{
        const eventId = req.params.id;
        const { date, time, description } = req.body;
        if (!date || !time || !description ) {
          return res.status(400).json({ message: "Date, time, and description are required" });
        }
        const event= await eventmodel.findByIdAndUpdate(eventId, { date, time, description });
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
          }
        return res.status(200).json({
            message: "Event updated successfully",
          });
    }
    catch(err){
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}
//delete event

const DeleteEvent= async(req,res)=>{
    try{
        const eventId = req.params.id;
        const event= await eventmodel.findByIdAndDelete(eventId);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
          } 
        return res.status(200).json({
            message: "Event deleted successfully",
          });
    }   
    catch(err){
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}
//get all events
const GetEvents= async(req,res)=>{
    try{
        const events= await eventmodel.find();
        return res.status(200).json({
            events
          });
    }   
    catch(err){
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}

//get event by id
const GetEventById= async(req,res)=>{
    try{
        const eventId = req.params.id;
        const event= await eventmodel
        .findById(eventId);
        if (!event) {
            return res.status(404).json({ message: "Event not found" });
          }
        return res.status(200).json({
            event
          });
    }
    catch(err){
        return res.status(500).json({ message: "Server error", error: err.message });
    }
}
// get participants for an event
// const GetParticipants= async(req,res)=>{
//     try{
//         const eventId = req.params.id;
//         const event= await eventmodel
//         .findById(eventId);
//         if (!event) {
//             return res.status(404).json({ message: "Event not found" });
//           }
//         return res.status(200).json({
//             participants: event.participant
//           });
//     }
//     catch(err){
//         return res.status(500).json({ message: "Server error", error: err.message });
//     }
// }

module.exports={CreateEvents,UpdateEvent,DeleteEvent,GetEvents,GetEventById};

