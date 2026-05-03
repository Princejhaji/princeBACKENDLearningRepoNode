import dotenv from 'dotenv'
import connectDB from "./db/index.js";



dotenv.config({
    path : "./env"
})

connectDB()
.then((result) => {
   app.listen(process.env.PORT || 8000 , () => {
    console.log("MONGO DB GOT CONNECTED ")
   })
    
    
}).catch((err) => {
    console.log("DB CONNECTION GOT FAILED " , err)});