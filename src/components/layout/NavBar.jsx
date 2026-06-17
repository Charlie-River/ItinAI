import "../../css/NavBar.css"
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";

export default function NavBar(){

    const navigate = useNavigate();

    return(
        <nav>
            {/* OnClick here navigates to previos page */}
            <button className="back-button" onClick={() => navigate(-1)}> <IoIosArrowBack size={24}/> </button>
            <span className="app-title">ItinAI</span>
        </nav>
    )
}