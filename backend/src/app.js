const express = require("express");
const app = express()
const models = require("./models/post.models")
const multer = require("multer");
const uploadfile = require("./services/storage.services")
const upload = multer({ storage : multer.memoryStorage()});
const cors =require('cors');
app.use(express.json());
app.use(cors());
app.post("/create-post",upload.single("image"), async (req,res) =>{

    console.log(req.body);
    console.log(req.file);

    const result = await uploadfile(req.file.buffer);
    console.log(result);
    const post = await models.create({
        image : result.url,
        caption : req.body.caption
    })
    return res.status(201).json({
        message : "post successfully",
         post
    })
})

app.get("/posts" ,async (req,res) =>{
 
     const posts = await models.find()

     return res.status(200).json({
        message : "post fetched successfully",
        posts
     })
})


module.exports =app;