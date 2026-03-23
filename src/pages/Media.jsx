import MediaList from "../components/MediaList";
import { media } from "../data/media";
import Nav from "../components/Nav";
export default function Media(){
     return(
      <>
      <Nav/>
      <div className="mediaa">
          <MediaList title="Our Inventory"
      items={media}/>
      </div>
      
      
      </>
     )
}