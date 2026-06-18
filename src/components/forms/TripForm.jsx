import { useState } from "react"
import TextInput from "./TextInput"
import TextArea from "./TextArea"
import InterestSelector from "./InterestSelector"
import PrimaryButton from "../buttons/PrimaryButton"
import { HiLocationMarker } from "react-icons/hi";
import { IoCalendar } from "react-icons/io5";
import { FaWallet } from "react-icons/fa6";
import "../../css/TripForm.css"

export default function TripForm() {

    const [formData, setFormData] = useState({
        destination: "",
        duration: "",
        budget: "",
        interests: [],
        additionalInfo: ""
    })

    const interestOptions = [
        "Sightseeing",
        "Food & Drink",
        "Shopping",
        "Nightlife",
        "Culture",
        "Nature",
        "Family Friendly"
    ]

    function handleChange(event) {
        const { name, value } = event.target

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function toggleInterest(interest) {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(item => item !== interest)
                : [...prev.interests, interest]
        }))
    }

    function handleSubmit(event) {
        event.preventDefault()

        console.log(formData)
        console.log(formData.interests)

        // Later send formData to AI service
    }

    return (
        <form className="trip-form" onSubmit={handleSubmit}>
            <TextInput
                label={
                <>
                <HiLocationMarker className="form-icon"/>
                Destination
                </>
            }
                name="destination"
                placeholder="e.g. Tokyo, Japan"
                value={formData.destination}
                onChange={handleChange}
            />

            <TextInput
                label={
                <>
                <IoCalendar className="form-icon"/>
                Duration
                </>
            }
                name="duration"
                placeholder="e.g. 3 days"
                value={formData.duration}
                onChange={handleChange}
            />

            <TextInput
                label={
                <>
                <FaWallet className="form-icon"/>
                Budget
                </>
            }
                name="budget"
                placeholder="e.g. £2000"
                value={formData.budget}
                onChange={handleChange}
            />

            <div className="form-group">
                <label>What are you interested in?</label>
                <p>Select all that apply</p>

                <InterestSelector
                    options={interestOptions}
                    selected={formData.interests}
                    onToggle={toggleInterest}
                />
            </div>

            <TextArea
                label="Additional Information"
                name="additionalInfo"
                placeholder="e.g. wheelchair access, dietary requirements, etc."
                value={formData.additionalInfo}
                onChange={handleChange}
            />

            <PrimaryButton 
                text="Generate Itinerary"
                type="submit"
            />
        </form>
    )
}