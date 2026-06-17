import "./css/App.css"
import PrimaryButton from "./components/buttons/PrimaryButton.jsx"
import Home from "./components/pages/Home.jsx"
import {Routes, Route} from "react-router-dom";
import GenerateTrip from "./components/pages/GenerateTrip.jsx";

export default function App(){
  return(
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/generate" element={<GenerateTrip />} />
    </Routes>
  )
}
