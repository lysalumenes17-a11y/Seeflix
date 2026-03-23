import { Link } from "react-router-dom"
import "./nav.css"
export default function Nav(){
    return (
        <>
        <div className="nav">
       <div className='nav-title'> <h2 >Seeflix</h2></div> 
            <nav className='nav-1'>
                <Link to="/"className="nav-2">Home</Link>
                <Link to="/Media" className="nav-2">Media</Link>
                <Link to="/About" className="nav-2">About</Link>
                <Link to="/Contact" className="nav-2"> Contact</Link>
               
            </nav>
        </div>
        
        </>
    )
}