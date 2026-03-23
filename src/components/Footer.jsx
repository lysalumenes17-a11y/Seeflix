import { Link } from "react-router-dom"
import { FaFacebook, FaInstagram } from "react-icons/fa6";
import { FaTiktok} from "react-icons/fa6"
import "./Footer.css"
export default function Footer(){
    return(
        <>

  <footer>
        <div className="footer-box">
              
            <div className="footer-men">
               <nav >
                <Link to="/"className="nav-foot">Home</Link>
                <Link to="/Media" className="nav-foot">Media</Link>
                <Link to="/About" className="nav-foot">About</Link>
                <Link to="/Contact" className="nav-foot"> Contact</Link>
               </nav>
            </div>
      <div className="icons">
                <a href="https://facebook.com" target="_blank"><FaFacebook/></a>
                <a href="https://instagrm.com" target="_blank"><FaInstagram/></a>
                <a href="https://tiktok.com" target="_blank"><FaTiktok/></a>    
        
        </div>  
            
               
              <p className="para">©, All rights reserved, Seeflix</p>  
    </div>











  </footer>
                 
        
        </>
    )
}