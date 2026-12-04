function EmployeeTable({ employees, onDelete, onPatchName }) {
    if (!employees || employees.length === 0) {
        return <p id="emptyEmployeeMessage">No employees found.</p>;
    }

    return (
        <table id="employeeTable">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Age</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Department</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {employees.map((emp) => (
                    <tr key={emp.empId}>
                        <td>{emp.empId}</td>
                        <td>{emp.empName}</td>
                        <td>{emp.empAge}</td>
                        <td>{emp.empEmail}</td>
                        <td>{emp.empPhone}</td>
                        <td>{emp.empDept}</td>
                        <td>
                            <button onClick={() => onPatchName(emp.empId)}>
                                Edit Name
                            </button>
                            <button onClick={() => onDelete(emp.empId)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default EmployeeTable;