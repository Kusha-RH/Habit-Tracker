import Habit from "../Models/Habit.js"
import HabitLog from "../Models/HabitLog.js"

const getToday = () => {
  return new Date().toISOString().split("T")[0];
};

const calculateStreak = (logs)=>{
    let streak = 0;
    let currentDate = new Date();
    currentDate.setHours(0,0,0,0);
    for(let log of logs){
        let logDate=new Date(log.getDate());
        logDate.setHours(0,0,0,0)
        if(logDate.getTime()===currentDate.getTime()){
            streak++;
            currentDate.setDate(logDate.getDate()-1);
        }
        else {
            break;
        }
    }
    return streak;
};
export const getAllHabits = async (req,res)=>{
    try{
        const habits = await Habit.find().lean();
        const logs = await HabitLog.find();
        res.status(200).json(habits);
        const logMap = new Map();

        const finalHabits = [];
        for(let log of logs){
            const id = log.habitId.toString();
            if(!logMap.has(id)){
                logMap.set(id,[])
            }
            logMap.get(id).push(log);
        }
            const streak = calculateStreak(logs);
            finalHabits.push({
                ...finalHabits,
                streak
            });
        
        res.json({finalHabits});
    }catch(error){
        res.status(500).json(error);
    }
};
export const addHabit=async(req,res)=>{
    try{
        // const newHabit= new Habit({name:req.body.name});
        const {name} = req.body;
        // const savedHabit = await newHabit.save();
        // res.status(201).json(savedHabit);

        if(!name || name.trim() === ""){
            res.status(400).json({message:"Habit name is required"});
        }
        const habit = await Habit.create({name}); 
        res.status(201).json(habit);
    }catch(error){
        res.status(500).json(error.message);
    }
}
export const toggleComplete=async(req,res)=>{
   try{ const {id}= req.params;
    const today = new Date().toISOString().split("T")[0];
    // today.setHours(0,0,0,0);
    
    // const endOfToday = new Date();
    // endOfToday.setHours(23, 59, 59, 999);
    const log=await HabitLog.findOne({
        habitId:id,
        date:today
    });

    if(log){
        // console.log("Found existing log! Flipping status...");
        log.completed=!(log.completed);
        await log.save();
        return res.status(200).json(log);
    }else{
        // console.log("no log found! creating one...");
        const newLog = new HabitLog({
            habitId:id,
            date:new Date().toISOString().split("T")[0],
            completed:true
        });
        await newLog.save();
return res.status(201).json({ message: "Created new log", newLog });    }
}catch(error){
    res.status(500).json(error.message);
}
};
