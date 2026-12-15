import express from "express";
import cors from "cors";

const app1 = express();

app1.use(cors())
app1.use(express.json())

app1.get('/health', (req,res) =>{
    return res.json({
        success: true,
        mesaage: "PORT is listening on 4000"
    })
})

export default app1;

