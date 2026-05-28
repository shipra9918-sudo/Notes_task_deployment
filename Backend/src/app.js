//cluster=storage+processor
//database
//cloud - mongodbAtlas

const express=require('express')
const noteModel=require('./model/note.model')
const cors = require("cors");
const path=require("path")


const app=express()
app.use(cors());

app.use(express.json())
app.use(express.static("./public"))

app.post("/api/notes",async(req,res)=>{
    const{title,description}=req.body;
   const note=await noteModel.create({
        title,description
    })
    res.status(201).json({
        message:"note created successfully",
        note
    })

})
app.get("/api/notes",async(req,res)=>{
    const note=await noteModel.find()
     res.status(201).json({
        message:"note created successfully",
        note
    })

})
app.delete("/api/notes/:index",async(req,res)=>{
const index=req.params.index
await noteModel.findByIdAndDelete(index)
res.status(200).json({
    message:"note deleted successfully"
})
})
app.patch("/api/notes/:index",async(req,res)=>{
const index=req.params.index
const {description}=req.body
await noteModel.findByIdAndUpdate(index,{description})
res.status(204).json({
    message:"note updated successfully"
})
})


app.use('*name',(req,res)=>{
res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

module.exports=app
