import { useState } from "react"
import TextInput from "./TextInput"
import TextArea from "./TextArea"
import InterestSelector from "./InterestSelector"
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

        // Later send formData to AI service
    }

    return (
        <form className="trip-form" onSubmit={handleSubmit}>
            <TextInput
                label="Destination"
                name="destination"
                placeholder="e.g. Tokyo, Japan"
                value={formData.destination}
                onChange={handleChange}
            />

            <TextInput
                label="Duration"
                name="duration"
                placeholder="e.g. 3 days"
                value={formData.duration}
                onChange={handleChange}
            />

            <TextInput
                label="Budget"
                name="budget"
                placeholder="e.g. £2000"
                value={formData.budget}
                onChange={handleChange}
            />

            <div className="form-group">
                <label>What are you interested in?</label>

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

            {/* This button needs styling from primary - either change primary to be a reusable component or create new*/}
            <button
                type="submit"
                className="generate-btn"
            >
                Generate Itinerary
            </button>
        </form>
    )
}