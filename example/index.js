
import express from "express"


const port = process.env.PORT || 5000
const app = express()


app.get("/", (req, res)=>{
    res.send("hi cpanel by express")
})


app.listen(port, (err)=>{
    if(err){
        console.log(err)
    }
})
