import express from 'express'
import {addMachineData,getMachineData} from '../controllers/MachineController.js'
import authMiddleware from '../middleware/authMiddleware.js'

const machineRouter=express.Router()

machineRouter.post('/machine-data',addMachineData)
machineRouter.get('/machine-data',authMiddleware,getMachineData
    
)


export default machineRouter