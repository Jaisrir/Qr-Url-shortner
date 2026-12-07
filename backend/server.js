const express = require('express')
const app = express()
require('dotenv').config();
const mongoose = require('mongoose')
const cors = require('cors')
const urlRouts = require('./routes/url.js')
app.use(express.json())
app.use(cors({
origin:process.env.FRONTEND_URL,
methods:["GET" , "POST"]
}))
app.use('/' , urlRouts)
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log('Connected to MongoDb')
    app.listen(process.env.PORT, ()=>{
        console.log(`Port Running on ${process.env.PORT}`)
    })
})
.catch((err)=>{
   console.log('Connection Error', err)
});