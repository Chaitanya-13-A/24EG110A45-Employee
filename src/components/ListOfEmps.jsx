import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import axios from "axios";


//Error handling for each api


function ListOfEmps() {
  const [emps, setEmps] = useState([]);
  const navigate = useNavigate();
 
  const gotoEmployee=(empObj)=>{
    try{
    //navigate to employee page show the deatails of selected employee object
    navigate("/employee",{state:empObj})
    }
    catch(error){
      console.error(error);
      alert("Error navigating to employee details");
    }
  }

   
  const editEmployee=(empObj)=>{
    try{

    //navigate to employee page show the deatails of selected employee object
    navigate("/edit-employee",{state:empObj})
    }catch(error){
      console.error(error);
      alert("Error navigating to edit employee page");
    }
  }

  const deleteEmployee=async(id)=>{
    try{
      let res=await axios.delete(`https://two4eg110a45-backend-employee.onrender.com/emp-api/employees/${id}`);
      if(res.status===200){
        getEmps(); //to get the updated list of employees after deletion
      }
    }catch(error){
      console.error(error);
      alert("Error deleting employee");
    }
  }

  async function getEmps() {
      let res = await axios.get("https://two4eg110a45-backend-employee.onrender.com/emp-api/employees");
      if (res.status === 200) {
        let resObj = res.data;
        setEmps(resObj.payload);
      }
    }

  //Get All Employees on component Loading
  useEffect(() => {
    getEmps();
  }, []);

  return (
    <div>
      <h1 className="text-4xl text-center">List of Employees</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {emps.map((empObj) => (
          <div key={empObj._id} className=" bg-white p-5 text-center rounded-2xl shadow-lg">
            <p>{empObj.email}</p>
            <p>{empObj.name}</p>
            {/*3 buttons */}
            <div className="gap-4 flex block-auto">
            <button onClick={() => gotoEmployee(empObj)} className="bg-green-400 p-2 rounded-2xl text-white gap-auto">View</button>
            <button onClick={() => editEmployee(empObj)} className="bg-blue-400 p-2 rounded-2xl text-white gap-auto">Edit</button>
            <button onClick={() => deleteEmployee(empObj._id)} className="bg-red-400 p-2 rounded-2xl text-white gap-auto">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListOfEmps;
