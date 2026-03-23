import Header from "../components/Header";
import Footer from "../components/Footer";
import MediaList from "../components/MediaList"
import { top_shows } from "../data/top_shows";
import { trending_movies } from "../data/trending_movies";
export default function Home() {

  return(
    <>
    <Header/>
   
    
   <div className="one">
     <MediaList title="Trending Movies " items={trending_movies}/>
     <MediaList title="Top TV Shows " items={top_shows}/> 
   </div>
    
     </>
   )
}