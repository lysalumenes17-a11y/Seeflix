import "./About.css"
import Nav from "../components/Nav"
export default function About(){
    return(
    <>
    <Nav/>
    <div className="about">
     <section className="about-part">
        <h2 className="titre-about">~~Seeflix~~</h2>
        <p className="about-part1">
          About us :
          Seeflix is the best place to feed all your cinema needs. Introduce you to our platform, be satisfied, be pleased with so much ease.
          Follow your instinct about experiencing this new trip with this amazing place that is provided for you!
          Here you go!
        </p>
     </section>
     <section className="about-part2">
           <h2>**Our main goal**</h2> 
        <p className="p-2">
          Here, our mission is to always give you what you desire!!
          Your need, our main goal. Your satisfaction, our priority.
          And our real final mission is to achieve the first one!!! 🎥
        </p>

     </section>
    </div>

    </>
    )
}