import express from 'express'
import cors from 'cors'
import { router } from './Auth/routes.js';
import dotenv from "dotenv"

dotenv.config()
const App= express();
const PORT=3000;

App.use(cors({ origin: 'http://localhost:5173' }))
App.use(express.json())

App.get("/",(req,res)=>{
    res.send("HII This is Basic Route")
})

App.use("/auth",router);

App.listen(PORT,()=>{
    console.log(`Yoyur APP is Running on Port ${PORT} visit http://localhost:${PORT}`)
})


