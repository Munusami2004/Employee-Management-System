import { Link } from "react-router-dom";

function nav(){
    return(
        <> 
        <h1>EMPLOYEE MANAGEMENT SYSYTEM</h1>

                <Link to="/">Home</Link>
                <Link to="/add">Add Employee</Link>
                <Link to="/employees">View Employee</Link>
                <Link to="/search">Search Employee</Link>
        
        
        
         </>
    );
}
export default nav;