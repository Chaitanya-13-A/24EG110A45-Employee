import React from 'react'
import {useForm} from "react-hook-form"
import { State } from 'react';
import { useLocation } from 'react-router';


function Employee() {
  //To get the employee object which is sent from list of emps page using useLocation hook  
  const {register, handleSubmit} = useForm();
  const { state } = useLocation();
  return (
    <div className='p-16 from-blue-300 via-amber-300 to-green-300 text-4xl text-center shadow-2xl'>
      <p>{state.name}</p>
      <p>{state.email}</p>
      <p>{state.designation}</p>
      <p>{state.companyNAme}</p>
    </div>
  )
}

export default Employee