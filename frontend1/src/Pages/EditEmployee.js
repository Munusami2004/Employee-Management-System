
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEmployeeById, updateEmployee} from "../Services/EmpService";
import EmployeeForm from "../Components/EmployeeForm";


function EditEmployee() {

    let { id } = useParams();
    let navigate = useNavigate();

    let [employees, setEmployees] = useState("");
    let [error, setError] = useState("");

    
    useEffect(() => {

        getEmployeeById(id)
            .then((response) => {
                setEmployees(response.data);
            })
            .catch((error) => {
                console.log(error);
                setError("Employee Not Found");
            });

    }, [id]);

 
    let handleUpdate = (updatedEmployee) => {

        updateEmployee(id, updatedEmployee)
            .then(() => {
                alert("Employee Updated Successfully!");
                navigate("/employees");
            })
            .catch((error) => {
                console.log(error);
                setError("Unable to Update Employee.");
            });
    };
    if(error){

        return <p>{error}</p>
    }
    if(!employees){
        return <p>Loading employee details..</p>
    }

    return (
        <>
            <h2>Edit Employee</h2>

            {error && <p>{error}</p>}

            {employees && (
                <EmployeeForm employee={employees} onSubmit={handleUpdate} buttonText="Update Employee"></EmployeeForm>
                
            )}
        </>
    );
}

export default EditEmployee;
