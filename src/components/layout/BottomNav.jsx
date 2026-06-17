import "../../css/BottomNav.css"
import { ImHome } from "react-icons/im";
import { IoCalendar } from "react-icons/io5";
import { IoPerson } from "react-icons/io5";

export default function BottomNav(){
    return (
        <footer>
            <div className="nav-button">
                <ImHome size={20}/>
                <p>Home</p>
            </div>
            <div className="nav-button">
                <IoCalendar size={20}/>
                <p>Itineraries</p>
            </div>
            <div className="nav-button">
                <IoPerson size={20}/>
                <p>Profile</p>
            </div>
        </footer>
    )
}