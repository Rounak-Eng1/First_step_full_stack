const mongoose =require("mongoose")
 
const postSchema =new mongoose.Schema({
    image : "string",
    caption : "string"
})
const models = mongoose.model("post",postSchema);

module.exports = models;

