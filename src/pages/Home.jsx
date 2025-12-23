
import Nav from "../components/Nav.jsx";
import "../styles/Home.css";
export default function Home(){
    return(
        <>
        <section className="hero">
        <Nav/>
        <div className="hero-p">
            <h1>Welcome to CuI`</h1>
            <p>Your ultimate solution for seamless customer interactions and management.</p>
        </div>
        </section>
        </>
    )
}