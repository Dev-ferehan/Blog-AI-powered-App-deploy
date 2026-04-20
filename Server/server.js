import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js';
import {adminRoute} from './Router/adminRoute.js';
import { blogRouter } from './Router/blogRouter.js';

const app=express();
app.use(cors())
await connectDB()


app.use(express.json())
const PORT = process.env.PORT || 3000;
app.get('/',(req,res)=>{

    res.send('Api is working');
})
app.use('/api/admin',adminRoute)
app.use('/api/blog', blogRouter)



app.listen(PORT,()=>{
    console.log('the server is running on port',PORT)
})