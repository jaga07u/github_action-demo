const express=require('express');
const app=express();
const PORT=8000;
app.get("/health",(req,res)=>{
     res.status(200).json({
        status: "ok",
        message: "API is healthy1"
    });
})

app.listen(PORT,()=>{
    console.log(`listening at ${PORT}`);
    
})