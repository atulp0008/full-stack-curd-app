let express=require("express");
const cors = require("cors");
let app=express();
let mongoose=require("mongoose");
const enquiryRouter = require("./APP/Route/web/enquiryRoutes");
require("dotenv").config();
app.use(cors())

app.use(express.json());
app.use('/api/enquiry',enquiryRouter)


mongoose.connect(process.env.DBURL).then(()=>{
    app.listen(process.env.PORT || 3000, ()=>{
      console.log("Server is running")
    })
}).catch((err)=>{
    console.log("error")
})
