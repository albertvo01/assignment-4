import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { TripContext } from "../context/TripContext"
import { trips, disruptions } from "../data/DummyData"
import { useAutoRead } from "../utils/speech.js"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import { addMinutes } from "../utils/time.js"
import { getAlternatives } from "../utils/trips.js"
import "../style/Disruption.css"
 
function listOr(items) {
  if (items.length <= 1) return items.join("")
  if (items.length === 2) return `${items[0]}, or ${items[1]}`
  return `${items.slice(0, -1).join(", ")}, or ${items[items.length - 1]}`
}
 
export default function RecoveryOptions() {
  const {
    selectedTripId, setSelectedTripId, setTripStatus, disruption, setDisruption,
    acceptedDelay, setAcceptedDelay, setNotice, preferences, clearTrip
  } = useContext(TripContext)
  const navigate = useNavigate()
 
  const [outcome, setOutcome] = useState("")
  const [confirmingCancel, setConfirmingCancel] = useState(false)
 
  const trip = trips.find((t) => t.trip === selectedTripId)
  const isDelay = disruption?.type === "delay"
  const alternatives = trip ? getAlternatives(trips, trip.trip, preferences) : []
  const waitArrival = trip && isDelay
    ? addMinutes(trip.arrival, acceptedDelay + disruptions.delay.minutes)
    : ""
 
  const rideChoices = alternatives.map(
    (alt) => `take Route ${alt.route} instead and arrive at ${alt.arrival}`
  )
  const noOtherRides = alternatives.length === 0
    ? "No other rides match your accessibility preferences right now. "
    : ""
 
  let summary = ""
  if (outcome) {
    summary = "Your trip has been cancelled. You can plan a new trip at any time."
  } else if (trip && disruption) {
    summary = isDelay
      ? `Your vehicle is running about ${disruptions.delay.minutes} minutes late. ${noOtherRides}You can ${listOr([`wait for your vehicle and arrive at ${waitArrival}`, ...rideChoices, "cancel your trip"])}. If you need help, you can also request assistance.`
      : `Your trip was cancelled, so your vehicle will not be arriving. ${noOtherRides}You can ${listOr([...rideChoices, "exit"])}. If you need help, you can also request assistance.`
  }
 
  useAutoRead(summary)
 
  if (outcome === "cancelled") {
    return (
      <main className="flow-page">
        <h1>Trip Cancelled</h1>
        <div className="flow-card" role="status">
          <h2>Your trip has been cancelled</h2>
          <p>Nothing else is needed. You can plan a new trip at any time.</p>
        </div>
        <button className="flow-primary" type="button" onClick={() => navigate("/")}>
          Plan a New Trip
        </button>
        <ReadAloudButton text={summary} />
      </main>
    )
  }
 
  if (!trip || !disruption) {
    return (
      <main className="flow-page">
        <h1>Recovery Options</h1>
        <p>There is nothing to recover from right now.</p>
        <button className="flow-primary" type="button" onClick={() => navigate("/status")}>
          Go to Trip Status
        </button>
      </main>
    )
  }
 
  function waitIt() {
    setAcceptedDelay(acceptedDelay + disruptions.delay.minutes)
    setDisruption(null)
    setNotice(`Waiting out the delay. New estimated arrival ${waitArrival}.`)
    navigate("/status")
  }
 
  function switchTo(alt) {
    setSelectedTripId(alt.trip)
    setTripStatus("confirmed")
    setAcceptedDelay(0)
    setDisruption(null)
    setNotice(`You switched to Route ${alt.route}. Estimated arrival ${alt.arrival}.`)
    navigate("/status")
  }
 
  function cancelTrip() {
    clearTrip()
    setOutcome("cancelled")
  }
 
  function exit() {
    clearTrip()
    navigate("/")
  }
 
  return (
    <main className="flow-page">
      <h1>Recovery Options</h1>
 
      <p>
        {isDelay
          ? `Your vehicle is delayed by about ${disruptions.delay.minutes} minutes. Choose what to do.`
          : "Your vehicle will not be arriving. Pick another ride or exit."}
      </p>
 
      {isDelay && (
        <section className="flow-card" aria-labelledby="opt-wait">
          <h2 id="opt-wait">Wait for your vehicle</h2>
          <p>Route {trip.route} · new estimated arrival <strong>{waitArrival}</strong></p>
          <button className="flow-primary" type="button" onClick={waitIt}>
            Wait for Route {trip.route}
          </button>
        </section>
      )}
 
      <section aria-labelledby="opt-other">
        <h2 id="opt-other" className="flow-heading">Pick another ride</h2>
        {alternatives.length === 0 ? (
          <div className="flow-card" role="status">
            <p>No other rides match your accessibility preferences right now.</p>
          </div>
        ) : (
          alternatives.map((alt) => (
            <div className="flow-card" key={alt.trip}>
              <h3>Route {alt.route}</h3>
              <p>Departs {alt.departure} · arrives <strong>{alt.arrival}</strong> · {alt.estimate}</p>
              <p className="flow-features">
                {alt.stepFree ? "✓ Step-free" : "✕ Not step-free"} · {alt.ramp ? "✓ Ramp" : "✕ No ramp"} · {alt.wheelchairSpace ? "✓ Wheelchair space" : "✕ No wheelchair space"}
              </p>
              <button className="flow-primary" type="button" onClick={() => switchTo(alt)}>
                Switch to Route {alt.route}
              </button>
            </div>
          ))
        )}
      </section>
 
      {isDelay ? (
        <section className="flow-card" aria-labelledby="opt-cancel">
          <h2 id="opt-cancel">Cancel the trip</h2>
          {confirmingCancel ? (
            <div role="alert">
              <p>Cancel this trip? You can plan a new one at any time.</p>
              <button className="flow-danger" type="button" onClick={cancelTrip}>
                Yes, Cancel Trip
              </button>
              <button className="flow-secondary" type="button" onClick={() => setConfirmingCancel(false)}>
                Keep My Options
              </button>
            </div>
          ) : (
            <button className="flow-secondary" type="button" onClick={() => setConfirmingCancel(true)}>
              Cancel Trip
            </button>
          )}
        </section>
      ) : (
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
 