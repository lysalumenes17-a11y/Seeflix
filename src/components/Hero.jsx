import "./hero.css"
import { Link } from "react-router-dom"
export default function Hero(){
    return(
        <>
       <div className="hero">
         <h1 className="hero-title">Streaming 📽<br/>is no longer a luxury, <br/>it’s a Lifestyle</h1>
         <h2>“The best of movies and TV series,<br/> all in one place.”</h2>
         <div className="button">
           <Link to={"/Media"}> <button>Start now</button></Link>
        </div>
       </div>
        </>
    )
}