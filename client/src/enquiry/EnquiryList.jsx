import React from "react";
  import { ToastContainer, toast } from 'react-toastify';
  
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import axios from "axios";

export default function EnquiryList({ data ,getAllenquiry,Swal,setFormData}) {

  let editRow=(editid)=>{
    axios.get(`http://localhost:8020/api/enquiry/single/${editid}`)
    .then((res)=>{

      let data=res.data
     setFormData(data.enquiry)
    })

  }



  let deleteRow = (delid) => {

    Swal.fire({
  title: "Do you want to save the changes?",
  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "Save",
  denyButtonText: `Don't save`
}).then((result) => {
    if (result.isConfirmed) {Swal.fire("Saved!", "", "success")
  axios.delete(`http://localhost:8020/api/enquiry/delete/${delid}`)
    .then((res)=>{
      toast.success("deleted Successfully")
      getAllenquiry()
    })
  }
  else if (result.isDenied) Swal.fire("Changes are not saved", "", "info");
});

    
  };
  return (
    <div>
             <ToastContainer />
      <h2 className="text-center font-bold my-1 py-1 text-lg bg-gray-200">
        Enquiry List
      </h2>

      <div className="overflow-x-auto">
        <Table striped>
          <TableHead>
            <TableHeadCell>Sr No.</TableHeadCell>
            <TableHeadCell>Name</TableHeadCell>
            <TableHeadCell>Email</TableHeadCell>
            <TableHeadCell>Phone No.</TableHeadCell>
            <TableHeadCell>Message</TableHeadCell>
            <TableHeadCell>Edit</TableHeadCell>
            <TableHeadCell>Delete</TableHeadCell>
          </TableHead>

          <TableBody className="divide-y">
            {data.length >= 1 ? (
              data.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item.phone}</TableCell>
                  <TableCell>{item.message}</TableCell>
                  <TableCell>
                    <button onClick={()=>editRow(item._id)} className="cursor-pointer text-blue-400 ">
                      Edit
                    </button>
                  </TableCell>
                  <TableCell>
                    <button
                      onClick={() => deleteRow(item._id)}
                      className="cursor-pointer text-red-400 "
                    >
                      Delete
                    </button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow className="bg-white dark:border-gray-700">
                <TableCell colSpan={7} className="text-center">
                  No Data Found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
