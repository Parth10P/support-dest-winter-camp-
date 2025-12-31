
const { PrismaClient } = require('@prisma/client/extension');
const express = require('express');
const app = express();

const prisma =new PrismaClient();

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

app.get("/ticket",async(req,res)=>{
    const data = await prisma.ticket.findMany({})
    res.status(201).json({message:data})
})

app.put("/ticket/:id",async(res,req)=>{
    const id = req.params.id;
    const {name,email} = req.body;

    const data = await prisma.ticket.findMany({
        where :{id}
    })
    if(data){
        const up = await prisma.ticket.update({
            where:{id},
            data:{name,email}
        })
        return res.status(201).json({message:up})
    }


})  
app.delete("/ticket/:id",async(req,res)=>{
    const data = await prisma.ticket.delete({
        where:{id}
    })
})




app.listen(3001,()=>{
    console.log("server is running on: ", "http://localhost:3001")
})