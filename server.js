const { Prisma } = require('@prisma/client/extension');
const express = require('express');
const app = express();

app.use(express.json())
app.get("/",(req,res)=>{
    res.send("hello this side parth")
})

app.post("/ticket", async(req,res)=>{
    const {name,email} = req.body;
    console.log(name,email)
    if (!name || !email){
        return res.send(501).json({message:"name and email is required"})
    }

    const data = await prisma.ticket.create({
        data:{name,email}
    })

    return res.status(200).json({"msg":data})
})



app.listen(3001,()=>{
    console.log("server is running on: ", "http://localhost:3001")
})