import { useContext } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate, Link } from "react-router-dom"
import { matchesPreferences } from "../utils/trips.js"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import { useAutoRead } from "../utils/speech.js"
import "../style/RouteResults.css"

export default function RouteResults() {
  // Saves the destination chosen and selected route to TripContext
  const {destination, setSelectedTripId, preferences} = useContext(TripContext)  
  const navigate = useNavigate()
  const naviConfirm = () => navigate("/confirm")

  const filteredTrips = trips.filter(trip => matchesPreferences(trip, preferences))

  const count = filteredTrips.length
  const summary = count === 0
    ? "Available routes. No routes match your accessibility preferences."
    : `Available routes. ${count} ${count === 1 ? "route" : "routes"} available. ${filteredTrips.map((trip) => `Route ${trip.route}, arrival time ${trip.arrival}.`).join(" ")}`

  useAutoRead(summary)

  return (
    <main className="route-results">

      <h1>Available Routes</h1>

      <p className="route-destination">
        {destination}
      </p>

      <p className="route-count">
        {filteredTrips.length} {filteredTrips.length === 1 ? "route" : "routes"} available
        </p>


      {filteredTrips.length === 0 && (
        <p role="status">
          No routes match your accessibility preferences. <Link to="/">Change your preferences</Link> to see more routes.
        </p>
      )}

      {filteredTrips.map((trip) => {
        const saveAndConfirm = () => {
          setSelectedTripId(trip.trip)
          naviConfirm()
        }

        return (
          <div className="result-card" key={trip.trip}>

            <div className="route-header">
              <h2>Route {trip.route}</h2>
              <span>{trip.estimate}</span>
            </div>

            <p className="route-arrival">
              Arrives at {trip.arrival}
            </p>

            <div className="route-features">

              <span className={trip.stepFree ? "available" : "unavailable"}>
                {trip.stepFree ? "✓ Step-free" : "✕ Not step-free"}
              </span>

              <span className={trip.ramp ? "available" : "unavailable"}>
                {trip.ramp ? "✓ Ramp access" : "✕ No ramp"}
              </span>

              <span className={trip.wheelchairSpace ? "available" : "unavailable"}>
                {trip.wheelchairSpace
                  ? "✓ Wheelchair space"
                  : "✕ No wheelchair space"}
              </span>

              <span className="walking-status">
                {trip.walking
                  ? "Walking required"
                  : "✓ No walking required"}
              </span>

            </div>

            <button
              className="select-route-button"
              type="button"
              onClick={saveAndConfirm}
            >
              Select Route
            </button>

          </div>
        )
      })}
      <ReadAloudButton text={summary} />
    </main>
  )
}
