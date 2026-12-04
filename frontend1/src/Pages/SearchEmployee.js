
import { useState } from "react";

import SearchBar from "../Components/SearchBar";
import EmployeeTable from "../Components/EmployeeTable";
import { searchEmployee } from "../Services/EmpService";
import EmployeeForm from "../Components/EmployeeForm";



function SearchEmployee() {

    let [searchValue, setSearchValue] = useState("");
    let [employees, setEmployees] = useState([]);
    let [message, setMessage] = useState("");
    let [error, setError] = useState("");

    const handleSearch = (event) => {

        event.preventDefault();

        if (!searchValue.trim()) {
            setMessage("Please enter an employee name");
            setEmployees([]);
            setError("");
            return;
        }

        setMessage("");
        setError("");

        searchEmployee(searchValue.trim())
            .then((response) => {

                setEmployees(response.data);

                if (response.data.length === 0) {
                    setMessage("No Employees Found.");
                }
            }).catch((error) => {

                console.log(error);
                setError("Search Failed");
                setEmployees([]);

            });
    };

    return (
        <div id="searchEmployeeContainer">

            <h2>Search Employee</h2>

            <form id="searchForm" onSubmit={handleSearch}>

                <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Enter Employee Name"
                />

                <button type="submit" id="searchButton">
                    Search
                </button>

            </form>

            {error && <p id="searchError">{error}</p>}

            {message && <p id="searchResultMessage">{message}</p>}

            {employees.length > 0 && (
                <EmployeeTable employees={employees} />
            )}

        </div>
    );
}

export default SearchEmployee;
