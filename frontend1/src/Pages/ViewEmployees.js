import { useEffect, useState } from "react";
import EmployeeTable from "../Components/EmployeeTable";
import { deleteEmployee, getAllEmployees,  updateEmployeeByName } from "../Services/EmpService";

function ViewEmployees(){

    let[employees, setEmployees]=useState([]);
    let[message, setMessage]=useState("");
    let[error, setError]=useState("")
    let[loading, setLoading]=useState(true);

    let fetchEmployees=()=>{

        setLoading(true);
        setError("");
        getAllEmployees().then((response)=>{
            setEmployees(response.data);
        }).catch((error)=>{
            console.log(error);
            setError("Unable to fetch the employee details..")

        }).finally(()=>{
            setLoading(false);

        })
    }
    useEffect(()=>{
        fetchEmployees();
    },[]);

    let handleDelete=(id)=>{
        let confirmDelete = window.confirm("Are you sure you want to delete this employee?");
        if(!confirmDelete){
            return;
        }
        deleteEmployee(id).then(()=>{
            setMessage("employee deleted successfully");
            fetchEmployees();
        }).catch((error)=>{
            console.log(error)
            setError("Unable to delete employee.")

        })
    }
    let handlePatchName = (id)=>{
        let newName = window.prompt("Enter the employee name: ");
        if(!newName || !newName.trim()){
            return;
        }
        updateEmployeeByName(id,newName.trim()).then(()=>{
            setMessage("Employee name successfully updated!")
            fetchEmployees();
        }).catch((error)=>{
            console.log(error);
            setError("Unable to update employee name");
        })
    }
    return(
        <>
       
    <div id="employeeListContainer">

        <h2>Employee Details</h2>

        <button id="refreshButton" onClick={fetchEmployees}>
            Refresh Employees
        </button>

        {message && <p id="employeeMessage">{message}</p>}

        {error && <p id="employeeError">{error}</p>}

        {loading ? (
            <p id="employeeLoading">Loading employees...</p>
        ) : (
            <EmployeeTable
                employees={employees}
                onDelete={handleDelete}
                onPatchName={handlePatchName}
            />
        )}

    </div>

        
        </>
    )
}
export default ViewEmployees;