import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Customer from "./pages/Customer.jsx";
import Admin from "./pages/Admin.jsx";
export default function App(){
    return(
        <>
        <Routes>
            <Route path="/" element={<Home/>}></Route>
            <Route path="customer" element={<Customer/>}></Route>
             <Route path="admin" element={<Admin/>}></Route>
        </Routes>
        </>
    )
}