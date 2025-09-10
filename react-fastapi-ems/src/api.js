//create centralised axios client and helper fns for backend
import axios from 'axios';

//declare base url
const BASE_URL = 'http://127.0.0.1:8000/'; 

//create axios instance
export const api = axios.create({baseURL: BASE_URL,
    headers:{"Content-Type":"application/json"},
    timeout:15000,

});



//CRUD helper functions
export const fetchEmployees = async (id) => {
    const res = await api.get('/employees');
    return res.data;
}

export const fetchEmployeeById = async (id) => {
    const res = await api.get(`/employees/${id}`);
    return res.data;
}

export const createEmployee = async (payload) => {
    const res = await api.post('/employees', payload);
    return res.data;
}

export const updateEmployee = async (id, payload) => {
    const res = await api.put(`/employees/${id}`, payload);
    return res.data;
}

export const fetchDepartments = async () => {
    const res = await api.get('/departments');
    return res.data;
}

export const deleteEmployee = async (id) => {
    const res = await api.delete(`/employees/${id}`);
    return res.data;
}
