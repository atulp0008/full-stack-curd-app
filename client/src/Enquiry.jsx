import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import { Button, Checkbox, Label, Textarea, TextInput } from "flowbite-react";
import Swal from "sweetalert2/dist/sweetalert2.js";
import EnquiryList from "./enquiry/EnquiryList";
import axios from "axios";

export default function Enquiry() {
  let [enquiryList, setEnquiryList] = useState([]);

  let [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    _id: "",
  });

  let callpapa = (e) => {
    e.preventDefault();
    // let formData = {
    //   name: e.target.name.value,
    //   email: e.target.email.value,
    //   phone: e.target.phone.value,
    //   message: e.target.message.value,
    // };
    if (formData._id) {
      axios.put(
        `http://localhost:8020/api/enquiry/update/${formData._id}`,
        formData,
      )
        .then((res) => {
         
          toast.success("Enquiry Updated succesfully");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          })
      
        getAllenquiry()
          })
    } 
    else {
      axios
        .post(`http://localhost:8020/api/enquiry/insert`, formData)
        .then((res) => {
          console.log(res.data);
          toast.success("you done it");
          setFormData({
            name: "",
            email: "",
            phone: "",
            message: "",
          });
        });
      getAllenquiry();
    }
  };

  let getValue = (e) => {
    let inputName = e.target.name;
    let inputValue = e.target.value;
    let oldData = { ...formData };
    oldData[inputName] = inputValue;
    setFormData(oldData);
  };
  let getAllenquiry = () => {
    axios
      .get(`http://localhost:8020/api/enquiry/view`)
      .then((res) => {
        return res.data;
      })
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.enquiryList);
        }
      });
  };
  useEffect(() => {
    getAllenquiry();
  }, []);
  return (
    <div>
      <ToastContainer />
      <h1 className="text-center font-bold text-[40px] py-1">User Enquiry</h1>
      <div className="grid grid-cols-[30%_auto] gap-2">
        <div className=" bg-gray-200">
          <h2 className="text-center font-bold my-1 text-lg"> Enquiry Form</h2>
          <form className="flex max-w-md flex-col  gap-4" onSubmit={callpapa}>
            <div className="mb-2 block ">
              <Label htmlFor="name" className="text-gray-800!">
                Your Name
              </Label>
              <TextInput
                id="name"
                value={formData.name}
                onChange={getValue}
                name="name"
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="mb-2 block ">
              <Label htmlFor="email" className="text-gray-800!">
                Your email
              </Label>
              <TextInput
                id="email"
                value={formData.email}
                onChange={getValue}
                name="email"
                type="email"
                placeholder="abc@gmail.com"
                required
              />
            </div>
            <div className="mb-2 block ">
              <Label htmlFor="phone" className="text-gray-800!">
                Phone No.
              </Label>
              <TextInput
                id="phone"
                value={formData.phone}
                onChange={getValue}
                name="phone"
                type="text"
                placeholder="999999999"
                required
              />
            </div>
            <div className="mb-2 block ">
              <Label htmlFor="message" className="text-gray-800!">
                Message
              </Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={getValue}
                name="message"
                placeholder="Leave a comment..."
                required
                rows={4}
              />{" "}
            </div>
            <button className="flex justify-center items-center py-1.5 cursor-pointer bg-amber-500 w-full rounded-lg">
              {formData._id ? "Update" : "Save"}
            </button>
          </form>
        </div>
        <EnquiryList
          data={enquiryList}
          getAllenquiry={getAllenquiry}
          Swal={Swal}
          setFormData={setFormData}
        />
      </div>
    </div>
  );
}
