import "./medialist.css"
import MediaCard from "./MediaCard.jsx";
export default function MediaList({title, items}){
    return(<section>
      <div className="all ">
         <div className="h2-title"><h2>{title}</h2></div>
       <div className="media-list">
        {items.map((item)=>(
            <MediaCard
            key={item.id}
            title={item.title}
            cover={item.cover}
            rating={item.rating}
            type={item.type}/>
        ) )}
        </div>
      </div>
 </section>)
}