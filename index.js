import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import productRouter from './Router/productRouter.js';


dotenv.config();


const app=express();

app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.status(200).send("welcome");
})

app.use('/api/product', productRouter);


const port=process.env.PORT || 5000;

app.listen(port,()=>{
    console.log("server started");
    
})