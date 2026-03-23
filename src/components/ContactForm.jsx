import { Link } from "react-router-dom"
import Nav from "../components/Nav"
import "./ContactForm.css"
export default function ContactForm(){
    return(
        <>
        <Nav/>
        <div className="contact">
         <div className="contact-part1">
            <h1>Ready to get in touch? 👉</h1>
            <p>* Want to share some advice, questions, ideas about Seeflix?
                <br></br>
                Keep us posted about, just write a little message! 
            </p>
               <div className="link">
              <Link to="#" className="number">(+509 3226-1520)📞</Link>
              <Link to="mailto:Seeflix11@gmail.com" className="mail">Seeflix11@gmail.com</Link>

         </div>
         </div>
      
         <div className="contact-box">
            <h2>Contact us</h2>
            <form>
                <input type="text" placeholder="Name"/>
                <input type="email" placeholder="Email"/>
                <textarea placeholder="Message"></textarea>
                <button type="submit">Send</button>
            </form>
            

            <Link to="/">Go back to home</Link>
         </div>
       </div>
    </>
    )
}