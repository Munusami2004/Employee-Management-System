import { Link } from "react-router-dom";

function Home() {
    return (
        <div id="dashboard">

            <aside id="sidebar">
                <h2>EMS</h2>
                <h3>Employee Management</h3>

                <nav>
                    <Link to="/">Dashboard</Link>
                    <Link to="/add">Add Employee</Link>
                    <Link to="/employees">View Employees</Link>
                    <Link to="/search">Search Employee</Link>
                </nav>
            </aside>

            <main id="mainContent">

                <header id="topHeader">
                    <h1>Employee Management System</h1>
                    <p>Manage your workforce in one place</p>
                </header>

                <section id="welcomeSection">
                    <h2>Welcome Back!</h2>
                    <p>
                        Manage employee information, track records
                        and keep your organization organized.
                    </p>
                    <Link to="/add" id="primaryButton">
                        + Add New Employee
                    </Link>
                </section>

                <h2 id="sectionTitle">Quick Access</h2>

                <section id="dashboardCards">

                    <div id="cardOne">
                        <h3>Add Employee</h3>
                        <p>Register new employees in your organization.</p>
                        <Link to="/add">Get Started →</Link>
                    </div>

                    <div id="cardTwo">
                        <h3>View Employees</h3>
                        <p>View and manage all employee records.</p>
                        <Link to="/employees">View Records →</Link>
                    </div>

                    <div id="cardThree">
                        <h3>Search Employee</h3>
                        <p>Quickly find employee information.</p>
                        <Link to="/search">Search Now →</Link>
                    </div>

                </section>

                <footer id="footer">
                    Employee Management System | Manage Smartly
                </footer>

            </main>
        </div>
    );
}



export default Home;