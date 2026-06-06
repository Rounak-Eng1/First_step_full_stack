require("dotenv").config();
const app = require("./src/app");
const dbConnect =require("./src/db/db");
dbConnect();

app.listen(3000, ()=>{
    console.log("you are connected to port 3000");
})
const cors = require("cors");

app.use(cors({
  origin: "https://first-step-full-stack.vercel.app/"
}));