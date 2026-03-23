import "./mediacard.css"
export default function MediaCard({title, cover, rating,type}){
    return(
         <div className="card">
         <img src={cover} alt={title}/>
         <div className="card-title">
            <h3>{title}</h3>
         <p>Rating:{rating}</p>
         <p>{type}</p>
         </div>
        </div>
      
    )
  }