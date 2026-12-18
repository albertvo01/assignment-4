import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { TripContext } from "../context/TripContext"
import { trips, disruptions } from "../data/DummyData"
import { useAutoRead } from "../utils/speech.js"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import { addMinutes } from "../utils/time.js"
import "../style/Disruption.css"

export default function DisruptionAlert() {
  const { selectedTripId, disruption, acceptedDelay, clearTrip } = useContext(TripContext)
  const navigate = useNavigate()

  const trip = trips.find((t) => t.trip === selectedTripId)
  const info = disruption ? disruptions[disruption.type] : null
  const isDelay = disruption?.type === "delay"

  const newArrival = trip && isDelay
    ? addMinutes(trip.arrival, acceptedDelay + disruptions.delay.minutes)
    : ""

  const summary = trip && info
    ? `${info.title}. ${info.description} Route ${trip.route} to ${trip.destinations}. ${isDelay ? `New estimated arrival ${newArrival}.` : "Please pick another ride or exit."}`
    : ""

  useAutoRead(summary)

  if (!trip || !info) {
    return (
      <main className="flow-page">
        <h1>Trip Alert</h1>
        <p>There are no alerts for your trip.</p>
        <button className="flow-primary" type="button" onClick={() => navigate("/status")}>
          Go to Trip Status
        </button>
      </main>
    )
  }

  function exit() {
    clearTrip()
    navigate("/")
  }

  return (
    <main className="flow-page">
      <h1>{info.title}</h1>

      <div className="alert-banner" role="alert">
        <span className="alert-label">
          <span aria-hidden="true">⚠ </span>
          {isDelay ? "Delay" : "Cancelled"}
        </span>
        <p>{info.description}</p>
      </div>

      <div className="flow-card">
        <h2>Route {trip.route}</h2>
        <p>{trip.destinations}</p>
        {isDelay ? (
          <>
            <p>Original arrival: <s>{addMinutes(trip.arrival, acceptedDelay)}</s></p>
            <p>New estimated arrival: <strong>{newArrival}</strong></p>
          </>
        ) : (
          <p>This trip is no longer running.</p>
        )}
      </div>

      <button className="flow-primary" type="button" onClick={() => navigate("/recovery")}>
        {isDelay ? "View Options" : "Pick Another Ride"}
      </button>

      {!isDelay && (
        <button className="flow-secondary" type="button" onClick={exit}>
          Exit
        </button>
      )}

      <button
        className="flow-secondary"
        type="button"
        onClick={() => navigate("/support", { state: { autoStart: true } })}
      >
        Request Assistance
      </button>

      <ReadAloudButton text={summary} />
    </main>
  )
}
