/*import './App.css'
import Navbar from "./components/Navbar";
import { useEffect, useState } from "react";
import { fetchEmployees } from "./api";
import EmployeeTable from "./components/EmployeeTable";


export default function App() {
  // state hooks
  const [data, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // load employees on mount
  useEffect(() => {
    loadEmployees();
  }, []);

  // async loader
  const loadEmployees = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to fetch");
    } finally {
      setLoading(false);
    }
  };

  // ✅ return must be here, outside loadEmployees
  return (
    <>
      <Navbar/> 
      <div className="container my-4">
        <h2>Employees</h2>

        {loading && <div className="alert alert-info">Loading...</div>}
        {error && <div className="alert alert-danger">{String(error)}</div>}

        <EmployeeTable
          data={data}
          onEdit={(emp) => alert('Edit clicked for ' + emp.EmployeeName)}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}
*/

import { Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import EmployeesPage from "./pages/EmployeesPage";
import DepartmentsPage from "./pages/DepartmentsPage";

export default function App() {
    return(
        <>
            <Navbar/>
            <Routes>
                <Route path="/" element={<EmployeesPage/>} />
                <Route path="/departments" element={<DepartmentsPage/>} />
            </Routes>
        </>
    )
}
