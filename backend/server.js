require("dotenv").config();
const app = require("./src/app");
const dbConnect =require("./src/db/db");
dbConnect();

app.listen(3000, ()=>{
    console.log("you are connected to port 3000");
})