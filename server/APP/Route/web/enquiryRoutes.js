let express = require("express");
const { enquiryInsert,enquiryList,deleterow,enquirySingleRow,updateRow } = require("../../Controller/web/enquiryController");
let enquiryRouter = express.Router();

enquiryRouter.post("/insert",enquiryInsert)
enquiryRouter.get("/view",enquiryList)
enquiryRouter.delete("/delete/:id",deleterow)
enquiryRouter.get("/single/:id",enquirySingleRow)
enquiryRouter.put("/update/:id",updateRow)

module.exports = enquiryRouter;
