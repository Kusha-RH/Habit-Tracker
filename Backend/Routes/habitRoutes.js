import express from 'express';
const router=express.Router();
import {getAllHabits,addHabit,toggleComplete} from "../Controllers/habitController.js";

router.get('/',getAllHabits);

router.post('/add',addHabit);

router.post('/:id/complete',toggleComplete);

export default router;