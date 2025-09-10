import { useEffect,useState } from "react";
import DepartmentsTable from "../components/DepartmentsTable";
import { fetchDepartments } from "../api";

export default function DepartmentsPage() {
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        const data = await fetchDepartments();
        setDepartments(Array.isArray(data) ? data : []);
    };

    return (
        <div className='container mt-4'>
            <h2>Departments</h2>
            <DepartmentsTable departments={departments} />
        </div>
    );
}
