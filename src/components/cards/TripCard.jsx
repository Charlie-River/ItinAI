import "../../css/TripCard.css"
import japanImg from"../../assets/japan.jpg"
import { HiLocationMarker } from "react-icons/hi";
import { IoCalendar } from "react-icons/io5";
import { FaWallet } from "react-icons/fa6";
import { SlOptionsVertical } from "react-icons/sl";

export default function TripCard(){
    return(
        <section className="travel-card">
            <div className="trip-image">
                <img 
                    src={japanImg} 
                    alt="Japan" 
                    className="travel-card-img" 
                />
            </div>

            <div className="trip-info">

                <button className="options-button">
                    <SlOptionsVertical />
                </button>

                <h3>Japan 2026</h3>
                
                <p><HiLocationMarker /> Shibuya, Tokyo</p>
                <p><IoCalendar /> 3 Days</p>
                <p><FaWallet /> £2000</p>
            </div>
        </section>

    )
}