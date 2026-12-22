require("dotenv").config()
const app = require("./app")
const connectionDB=require("./config/db.js")

const PORT = process.env.PORT || 4000

const start = async ()=>{
    try{
        await connectionDB()
        app.listen(PORT,()=>{
            console.log(`server is running ${PORT}`);
            
        })
    }catch(err){
        console.log(err);
        
    }
}

start()