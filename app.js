import express, { request, response } from "express";
import mongoose from "mongoose";
import Usermodel from "./Schema.js";



const app= express()
const PORT=5000;
const URI='mongodb+srv://crud:crud12345@cluster0.2pwogt5.mongodb.net/?appName=Cluster0'

app.use(express.json())
app.use(express.urlencoded({extended:true}))

mongoose.connect(URI)
.then(()=>{
    console.log("Connected to MOngoDB");

})
.catch((err)=>{
    console.log("MongoDb connection error",err);
})


app.post("/createuser",async(request,response)=>{
console.log("body",request.body)
try{
    const UserResponse= await Usermodel.create(request.body)
    console.log("response",UserResponse)
    response.json({
        message:"USER CREATED!",
        data:UserResponse
    })
}
catch(error){
    console.log("error",error.message)
    response.json({
        message:error.message||"some thing went wrong!",
        data:null
    })
}
})

app.get("/getAllUser",async(request,response)=>{

try{
    const UserResponse= await Usermodel.find()
    console.log("response",UserResponse)
    response.json({
        message:"Fetch ALL USERs",
        data:UserResponse
    })
}
catch(error){
    console.log("error",error.message)
    response.json({
        message:error.message||"some thing went wrong!",
        data:null
    })
}
})

app.post("/updateuser/:id",async(request,response)=>{
    console.log("id",request.params.id)
    const userID=request.params.id
    const body=request.body
    const updateResponse=await Usermodel.findByIdAndUpdate(userID,body, {new:true})
    response.json({
        message:"user updated",
        data:updateResponse
    })
})

app.post("/deleteuser/:id",async(request,response)=>{
   
    const userID=request.params.id
    const deleteResponse=await Usermodel.findByIdAndDelete(userID)
    response.json({
        message:"deleted user",
        data:null
    })
})
app.listen(PORT, () => 
  console.log(`server running on http://localhost:${PORT}`)
);

// step1 init -y
// step2 npm i express
// step3 npm install mongoose
// step4 npm i --global nodemon
// step 5 ek file bana lo .gitignore ki os mei ja kar likho node_modules bs 

// step6 package.js mai jao "main": "app.js", type module karo aur "start": "nodemon app.js" bs