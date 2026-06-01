require("dotenv").config()
const app = require('./src/app.js')
const connecttoDB = require("./src/config/db.js")

connecttoDB()

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
    
    console.log("hello");
    
    
    
    
})