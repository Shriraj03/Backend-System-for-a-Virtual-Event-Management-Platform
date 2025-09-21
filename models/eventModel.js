const mongoose= require('mongoose');
const eventSchema= new mongoose.Schema({
    
    date:{type:Date, required:true},
    time:{type:String, required:true},
    description:{type:String, required:true},
    participant :{type:Array, required:true}
});

module.exports=mongoose.model('Event',eventSchema);