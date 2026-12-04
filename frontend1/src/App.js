import {BrowserRouter,Routes,Route} from "react-router-dom";
import "./App.css";
import  Home from "./Pages/Home";
import AddEmployee from "./Pages/AddEmployee";
import ViewEmployees from "./Pages/ViewEmployees";
import EditEmployee from "./Pages/EditEmployee";
import SearchEmployee from "./Pages/SearchEmployee";

function App() {
  return (
    <>
   
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home></Home>}></Route>
      <Route path="/add" element={<AddEmployee />} />
      <Route path="/employees" element={<ViewEmployees />} />
      <Route path="/edit/:id" element={<EditEmployee />} />
      <Route path="/search" element={<SearchEmployee />} />
    </Routes>
    </BrowserRouter>

    </>
  );
}

export default App;
