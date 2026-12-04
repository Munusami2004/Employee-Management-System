import { useState } from "react";
import EmployeeForm from "../Components/EmployeeForm";
import { addEmployee } from "../Services/EmpService";

function AddEmployee() {
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleAddEmployee = (emp) => {
        setMessage("");
        setError("");

        addEmployee(emp)
            .then((response) => {
                setMessage("Employee Added Successfully!");
            })
            .catch((error) => {
                console.log(error);
                setError("Unable to add employee");
            });
    };

    return (
        <div id="employeeFormContainer">
            <h2>Add Employee Details</h2>

            <EmployeeForm
                onSubmit={handleAddEmployee}
                buttonText="Add Employee"
            />

            {message && <p id="employeeMessage">{message}</p>}
            {error && <p id="employeeError">{error}</p>}
        </div>
    );
}

export default AddEmployee;