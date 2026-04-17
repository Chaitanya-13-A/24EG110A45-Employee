import React, { useEffect } from 'react';
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from 'react-router';
import axios from 'axios';

function EditEmployee() {
  const { register, handleSubmit, formState: { errors }, setValue } = useForm();
  const navigate = useNavigate();

  // ✅ Get state FIRST
  const { state } = useLocation();

  // ✅ Set existing values
  useEffect(() => {
    if (state) {
      setValue("name", state.name);
      setValue("email", state.email);
      setValue("designation", state.designation);
      setValue("companyName", state.companyName);
    }
  }, [state, setValue]);

  // ✅ Correct submit function
  const onSubmit = (data) => {
    saveEditedEmployee(data);
  };

  // ✅ API call fixed
  const saveEditedEmployee = async (modifiedEmpObj) => {
    try {
      const res = await axios.put(
        `https://two4eg110a45-backend-employee.onrender.com/emp-api/employees/${state._id}`,
        modifiedEmpObj
      );

      if (res.status === 200) {
        alert("Employee details updated successfully");
        navigate("/list");
      }
    } catch (error) {
      console.error(error);
      alert("Error updating employee");
    }
  };

  return (
    <div className='p-16 from-blue-300 via-amber-300 to-green-300 text-4xl text-center shadow-2xl'>
      <h1>Edit Employee</h1>
      
      {/* ✅ Use onSubmit */}
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} placeholder="Name" />
        <input {...register("email")} placeholder="Email" />
        <input {...register("designation")} placeholder="Designation" />
        <input {...register("companyName")} placeholder="Company Name" />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default EditEmployee;