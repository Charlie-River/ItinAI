import "../../css/PrimaryButton.css"
import { useNavigate } from "react-router-dom";

export default function PrimaryButton({onClick}){

    const navigate = useNavigate();

    return (
        <button
            className="primary-button"
            onClick={() => navigate("/generate")}
        >
            <p>+ Generate New Itinerary</p>
        </button>
    )
}