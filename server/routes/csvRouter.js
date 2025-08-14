import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import getCsv from '../controllers/csvController.js'

const csvRouter=express.Router()
csvRouter.get('/get-csv',authMiddleware,getCsv)


export default csvRouter