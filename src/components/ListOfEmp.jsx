import { useEffect, useState } from "react";

function ListOfEmps() {
  const [emps, setEmps] = useState([]);

  useEffect(() => {
    async function fetchEmps() {
      let res = await fetch("https://two4eg110a45-backend-employee.onrender.com/emp-api/employees");
      let data = await res.json();
      setEmps(data);
    }
    fetchEmps();
  }, []);

  return (
    <div>
      <h1>List of Employees</h1>

      {emps.map((emp) => (
        <div key={emp.email}>
          <h3>{emp.name}</h3>
        </div>
      ))}
    </div>
  );
}

export default ListOfEmps;