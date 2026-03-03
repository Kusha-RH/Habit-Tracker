import mongoose from 'mongoose'

const habitSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        unique:true
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});
const Habit = mongoose.model('Habit',habitSchema);
export default Habit;