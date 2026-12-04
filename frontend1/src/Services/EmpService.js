
import axios from "axios";

const API_URL = "http://localhost:8051/employee";

// Get all employees
let getAllEmployees = () => {
    return axios.get(API_URL);
};

// Get employee by ID
let getEmployeeById = (id) => {
    return axios.get(`${API_URL}/${id}`);
};

// Add new employee
let addEmployee = (emp) => {
    return axios.post(API_URL, emp);
};

// Update all employee details
let updateEmployee = (id, emp) => {
    return axios.put(`${API_URL}/${id}`, emp);
};

// Update employee name only
let updateEmployeeByName = (id, name) => {
    return axios.patch(`${API_URL}/${id}`, {
        empName: name
    });
};

// Delete employee
let deleteEmployee = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};

// Search employee by name
let searchEmployee = (name) => {
    return axios.get(`${API_URL}/search`, {
        params: {
            name: name
        }
    });
};

// Export all API methods
export {
    getAllEmployees,
    getEmployeeById,
    addEmployee,
    updateEmployee,
    updateEmployeeByName,
    deleteEmployee,
    searchEmployee
};
