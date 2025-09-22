import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './configs/mongodb.js'
import clerkWebhooks from './controllers/webhook.js'


connectDB()  //Connect to DB
.then(()=>{
    console.log("DB Connected, Starting the server")
})
.catch((error)=>{
    console.log("Error in DB connection",error.message)
    process.exit(1) //exit with failure 
})

//Initialize Express
const app = express()

//Middlewares
app.use(cors())

//Routes
app.get('/',(req,res)=>{
    res.send("App is running")
})

app.post('/clerk',express.json(),clerkWebhooks)

//Port
const port = process.env.PORT || 5000
app.listen(port,()=>{
    console.log(`Server is listening on Port : ${port}`)
})