const enquiryModel = require("../../models/enquiry.model");
let enquiryInsert = (req, res) => {
  let { name, email, phone, message } = req.body;
  let enquiry = new enquiryModel({
    name,
    email,
    phone,
    message,
  });
  enquiry
    .save()
    .then(() => {
      res.send({ status: 1, mes: "Enquiry Saved Successfully" });
    })
    .catch((err) => {
      res.send({ status: 0, mes: "Error while saving", error: err });
    });
};

let enquiryList = async (req, res) => {
  let enquiry = await enquiryModel.find();
  res.send({ status: 1, enquiryList: enquiry });
};

let deleterow = async (req, res) => {
  let delid = req.params.id;
  let delRow = await enquiryModel.deleteOne({ _id: delid });
  res.send({ status: 1, message: "Deleted Successfully", delRow });
};

let enquirySingleRow = async (req, res) => {
  let enid = req.params.id;
  let enquiry = await enquiryModel.findOne({ _id: enid });
  res.send({ status: 1, message: "Successfully", enquiry });
};

let updateRow = async (req, res) => {
  try {
    let upid = req.params.id;

    let { name, email, phone, message } = req.body;

    let updatedData = await enquiryModel.findByIdAndUpdate(
      upid,
      { name, email, phone, message },
      { new: true }, 
    );

    res.send({
      status: 1,
      message: "Updated Successfully",
      data: updatedData,
    });
  } catch (err) {
    console.log(err);
    res.status(500).send({
      status: 0,
      message: "Update Failed",
    });
  }
};

module.exports = {
  enquiryInsert,
  enquiryList,
  deleterow,
  enquirySingleRow,
  updateRow,
};
