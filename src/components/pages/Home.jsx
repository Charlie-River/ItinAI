import "../../css/Home.css"
import NavBar from "../layout/NavBar.jsx"
import BottomNav from "../layout/BottomNav.jsx"
import homeImg from "../../assets/home-img.jpg"
import PageContainer from "../layout/PageContainer.jsx"
import PrimaryButton from "../buttons/PrimaryButton.jsx"
import TripCard from "../cards/TripCard.jsx"
import GenerateTrip from "./GenerateTrip.jsx"
import { useNavigate } from "react-router-dom";

export default function Home(){

    const navigate = useNavigate();

    return (
            <PageContainer>
                <NavBar />
                <main className="content">

                    {/* This will be displayed if the user has no itineraries */}
                    <section className="card welcome-card">
                        <h1 className="title"> Welcome to ItinAI </h1>
                        <p>AI powered travel itineraries, made for you</p>
                        <img src={homeImg} alt="background image of holiday" className="home-img" />
                    </section>

                    <section className="card no-itinerary">
                        <h2>You have no itineraries yet</h2>
                        <p> Let's create you first adventure!</p>

                        <PrimaryButton 
                        text="+ Generate New Itinerary" 
                        onClick={() => navigate("/generate")} 
                        />

                    </section>

                    {/* This will be displayed if the user has itineraries, 
                    itinerararies list not yet completed */}
                    <h2 className="title"> Your Itineraries </h2>
                    <TripCard />


                </main>
                <BottomNav />
            </PageContainer>
    )
}