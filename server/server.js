import dotenv from "dotenv";
dotenv.config();

import express from 'express'
import cors from 'cors'
import { connectDb } from './config/dbConfig.js'
import machineRouter from "./routes/machineRouter.js";
import adminRouter from "./routes/adminController.js";
import csvRouter from "./routes/csvRouter.js";


const app=express()

app.use(express.json())
app.use(cors(
    {
        origin:"*"
    }
))

connectDb()

app.use('/api',machineRouter)
app.use('/api',adminRouter)
app.use('/api',csvRouter)




app.listen(process.env.PORT)
