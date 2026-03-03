import mongoose from 'mongoose'

const habitLogSchema=new mongoose.Schema({
    habitId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Habit",
        required:true
    },
    date:{
        type:String,
        required:true
    },
    completed:{
        type:Boolean,
        default:false
    }
});

habitLogSchema.index({habitId:1,date:1,completed:true},{unique:true})
const HabitLog=mongoose.model('HabitLog',habitLogSchema);
export default HabitLog;