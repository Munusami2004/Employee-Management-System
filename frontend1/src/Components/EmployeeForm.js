import { useState, useEffect } from "react";

function EmployeeForm({ initialData = null, onSubmit, buttonText }) {
    const [empName, setEmpName] = useState("");
    const [empAge, setEmpAge] = useState("");
    const [empEmail, setEmpEmail] = useState("");
    const [empPhone, setEmpPhone] = useState("");
    const [empDept, setEmpDept] = useState("");

    useEffect(() => {
        if (initialData) {
            setEmpName(initialData.empName || "");
            setEmpAge(initialData.empAge || "");
            setEmpEmail(initialData.empEmail || "");
            setEmpPhone(initialData.empPhone || "");
            setEmpDept(initialData.empDept || "");
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const employeeData = {
            empName: empName.trim(),
            empAge: Number(empAge),
            empEmail: empEmail.trim(),
            empPhone: empPhone.trim(),
            empDept: empDept.trim()
        };

        if (initialData && initialData.empId) {
            employeeData.empId = initialData.empId;
        }

        onSubmit(employeeData);

        if (!initialData) {
            setEmpName("");
            setEmpAge("");
            setEmpEmail("");
            setEmpPhone("");
            setEmpDept("");
        }
    };

    return (
        <form id="employeeForm" onSubmit={handleSubmit}>
            <div id="formGroup">
                <label>Name:</label>
                <input
                    type="text"
                    value={empName}
                    onChange={(e) => setEmpName(e.target.value)}
                    required
                />
            </div>

            <div id="formGroup">
                <label>Age:</label>
                <input
                    type="number"
                    value={empAge}
                    onChange={(e) => setEmpAge(e.target.value)}
                    required
                />
            </div>

            <div id="formGroup">
                <label>Email:</label>
                <input
                    type="email"
                    value={empEmail}
                    onChange={(e) => setEmpEmail(e.target.value)}
                    required
                />
            </div>

            <div id="formGroup">
                <label>Phone:</label>
                <input
                    type="text"
                    value={empPhone}
                    onChange={(e) => setEmpPhone(e.target.value)}
                    required
                />
            </div>

            <div id="formGroup">
                <label>Department:</label>
                <input
                    type="text"
                    value={empDept}
                    onChange={(e) => setEmpDept(e.target.value)}
                    required
                />
            </div>

            <button id="submitButton" type="submit">{buttonText}</button>
        </form>
    );
}

export default EmployeeForm;