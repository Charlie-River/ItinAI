import TripForm from "../forms/TripForm";
import BottomNav from "../layout/BottomNav";
import NavBar from "../layout/NavBar";
import PageContainer from "../layout/PageContainer";
import "../../css/GenerateTrip.css"

export default function GenerateTrip(){
    return(
        <PageContainer>
            <NavBar />
                <section className="content">
                    <h1>Plan Your Trip</h1>
                    <p>Tell us about your preferences and we'll do the rest.</p>
                    {/* Form to generate a trip */}
                    <TripForm />
                </section>
            <BottomNav />
        </PageContainer>
    )
}