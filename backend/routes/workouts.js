const express = require('express')
const {
    createWorkout,
    getWorkouts,
    getWorkout,
    deleteWorkout,
    updateWorkout

} = require('../controllers/workoutController')

const router = express.Router()

//all wourkouts
router.get('/', getWorkouts)

//single wourkouts
router.get('/:id', getWorkout)

//POST a new workout
router.post('/', createWorkout )

//Delete workout
router.delete('/:id', deleteWorkout)

//Update workout
router.patch('/:id', updateWorkout)

module.exports = router