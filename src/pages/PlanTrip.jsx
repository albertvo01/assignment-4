import { useContext, useState } from "react"
import { TripContext } from "../context/TripContext"
import { destinations, preferences as preferenceOptions} from "../data/DummyData.js"
import { useNavigate } from "react-router-dom"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import { useAutoRead } from "../utils/speech.js"
import "../style/PlanTrip.css"

const shortLabels = 
{
  stepFree: "Step-free route",
  ramp: "Ramp access",
  wheelchairSpace: "Wheelchair space",
  walking: "Allow walking"
}

export default function PlanTrip() {
  // Saves the destination chosen and selected accessibility preferences to TripContext
  const {destination, setDestination, preferences, setPreferences } = useContext(TripContext)

  const summary = "Plan trip. Choose a destination."
  useAutoRead(summary)

  //Navigates to the Results page, shows a error if no destination is picked
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const naviResult = () => {
      if (destination === ""){
        setError("Error: Need to pick destination")
      }
      else{
        setError("")
        navigate('/results')
      }
    }


  // It toggles selected preferences to be true/false
  function togglePreference(id) {
    setPreferences((prev) => ({
      ...prev, [id]:!prev[id]
    }))
  }

  // Shows a list of destinations (there's only one destination in the dummy data file), able to select accessibility preferences, 
  // and trying to move to the reults page without picking a destination will show a error message
    return (
    <main className="plan-trip">
      <h1>Plan Trip</h1>

      <div className="destination-section">
        <label htmlFor="destination">
          Where are you going?
        </label>

        <select
          id="destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        >
          <option value="">Choose a Destination</option>

          {destinations.map((place) => (
            <option key={place} value={place}>
              {place}
            </option>
          ))}
        </select>

        {error && (
          <p className="trip-error" role="alert">
            {error}
          </p>
        )}
      </div>

      <h2 id="plan-preference-heading" className="preference-heading">
          Accessibility Preferences
        </h2>

        <fieldset
          className="preference-card"
          aria-labelledby="plan-preference-heading"
>

        {preferenceOptions.map((item) => (
          <label className="preference-row" key={item.id}>
            <span>{shortLabels[item.id] || item.label}</span>

            <input
              className="preference-toggle"
              type="checkbox"
              role="switch"
              id={item.id}
              checked={!!preferences[item.id]}
              onChange={() => togglePreference(item.id)}
            />
          </label>
        ))}
      </fieldset>

      <button
        className="find-routes-button"
        type="button"
        onClick={naviResult}
      >
        Find Routes
      </button>

      <ReadAloudButton text={summary} />
    </main>
  )
}