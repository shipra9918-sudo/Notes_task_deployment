require("dotenv").config()
const mongoose=require('mongoose')
const connecttoDb=require('./src/config/database')
const app=require('./src/app')

connecttoDb();
app.listen(3000,()=>{
    console.log("server is running on the port 3000")
})