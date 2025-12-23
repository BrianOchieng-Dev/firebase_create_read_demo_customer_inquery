
import {Link} from 'react-router-dom';
import '../styles/Nav.css';
import { useState } from 'react';   
export default function Nav(){
 const [open, setOpen] = useState(false);
    return(
        <>
        <div className="navbox">
            <h1>CuI`</h1>

        <div
        className="menu-toggle"
        onClick={() => {
          setOpen(!open);
          console.log("Menu open:", !open);
        }}
      >
        ☰
      </div>
            <div className={`nav ${open ? 'active' : ''}`}>
                <Link to="/">Home</Link>
                <Link to="/customer">Customer</Link>
                <Link to="/admin">Admin</Link> 
                
            </div>
        </div>
        </>
    )
}