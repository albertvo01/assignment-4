import { useContext, useEffect, useState } from "react"
import { TripContext } from "../context/TripContext"
import { trips } from "../data/DummyData"
import { useNavigate } from "react-router-dom"
import { useAutoRead } from "../utils/speech.js"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import { addMinutes } from "../utils/time.js"
import { disruptions } from "../data/DummyData"
import "../style/TripStatus.css"

const stages = ["Confirmed", "Boarding", "In Transit", "Arrived"]

export default function TripStatus() {
  const {
    selectedTripId,
        tripStatus,
    setTripStatus,
    setDisruption,
    acceptedDelay,
    notice,
    clearTrip
  } = useContext(TripContext)

  const navigate = useNavigate()

  const selectedTrip = trips.find(
    (trip) => trip.trip === selectedTripId
  )

  // Demo countdown in seconds. Long enough to try the simulation controls; a delay the passenger
  // chose to wait out adds 10 seconds.
  const [seconds, setSeconds] = useState(20 + (acceptedDelay ? 10 : 0))

  const stageIndex = {
    confirmed: 0,
    boarding: 1,
    inTransit: 2,
    arrived: 3
  }[tripStatus] ?? 0

  // Automatically progress the trip
  useEffect(() => {
    if (!selectedTrip) return

    if (tripStatus === "confirmed" || tripStatus === "inTransit") {
      if (seconds === 0) {
        setTripStatus(
          tripStatus === "confirmed" ? "boarding" : "arrived"
        )
        return
      }

      const timer = setTimeout(() => {
        setSeconds((previous) => previous - 1)
      }, 1000)

      return () => clearTimeout(timer)
    }
  }, [seconds, tripStatus, selectedTrip, setTripStatus])

  // Confirm that the passenger has boarded
  function confirmBoarding() {
    setSeconds(15)
    setTripStatus("inTransit")
  }

  // Return to the home page
  function finishTrip() {
    clearTrip()
    navigate("/")
  }

  // Prototype controls: start a simulated disruption and show the alert
  function simulate(type) {
    setDisruption({ type })
    navigate("/alert")
  }

  // Current status message
  const statusMessage = {
    confirmed: "Vehicle approaching",
    boarding: "Vehicle has arrived",
    inTransit: "Traveling to destination",
    arrived: "Destination reached"
  }[tripStatus]

  const estimatedArrival = selectedTrip
    ? addMinutes(selectedTrip.arrival, acceptedDelay)
    : ""

  // Status comes first, then the trip details
  const summary = selectedTrip && tripStatus
    ? `Trip status: ${statusMessage}. ${notice ? notice + " " : ""}Route ${selectedTrip.route} to ${selectedTrip.destinations}. Estimated arrival ${estimatedArrival}. ${tripStatus === "confirmed" ? "Please wait at your pickup location." : ""} ${tripStatus === "boarding" ? "Your vehicle is ready. Confirm when you have boarded." : ""} ${tripStatus === "arrived" ? "You have reached your destination." : ""}`
    : ""

  useAutoRead(summary)

  // No active trip
  if (!selectedTrip || !tripStatus) {
    return (
      <main className="trip-status">
        <h1>Trip Status</h1>
        <p>No active trip.</p>

        <button
          className="status-button"
          onClick={() => navigate("/")}
        >
          Plan a Trip
        </button>
      </main>
    )
  }

  return (
    <main className="trip-status">

      <h1>Trip Status</h1>

      {/* Progress bar */}
      <div className="trip-progress">

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${stageIndex / 3 * 100}%` }}
          />
        </div>

        {stages.map((stage, index) => (
          <div className="progress-step" key={stage}>

            <div className={
              index <= stageIndex
                ? "step-circle active"
                : "step-circle"
            }>
              {index < stageIndex ? "✓" : index + 1}
            </div>

            <span aria-current={
              index === stageIndex ? "step" : undefined
            }>
              {stage}
            </span>

          </div>
        ))}
      </div>

      {/* Route information */}
      <div className="status-card">

        <h2>Route {selectedTrip.route}</h2>
        <p>{selectedTrip.destinations}</p>
        <p>Estimated arrival: <strong>{estimatedArrival}</strong></p>
        <p>Accessibility accommodations: <strong>Confirmed</strong></p>

        {notice && (
          <p className="status-notice" role="status">
            {notice}
          </p>
        )}

        <hr />

        <p>Current Status</p>

        <h2 className="current-status" aria-live="polite">
          {statusMessage}
        </h2>

        {tripStatus === "confirmed" && (
          <div>
            <p>Vehicle arriving in:</p>
            <h2 className="countdown">{seconds} seconds</h2>
          </div>
        )}

        {tripStatus === "inTransit" && (
          <div>
            <p>Time remaining:</p>
            <h2 className="countdown">{seconds} seconds</h2>
          </div>
        )}

      </div>

      {/* Boarding information */}
      {(tripStatus === "confirmed" ||
        tripStatus === "boarding") && (

        <div className="status-card">

          <h3>Boarding Instructions</h3>

          <p>
            {tripStatus === "confirmed"
              ? "Wait at your designated pickup location."
              : "Your vehicle has arrived. Board when ready."}
          </p>

          <p>{selectedTrip.stepFree
            ? "✓ Step-free access" : "✕ Not step-free"}</p>

          <p>{selectedTrip.ramp
            ? "✓ Ramp access" : "✕ No ramp access"}</p>

          <p>{selectedTrip.wheelchairSpace
            ? "✓ Wheelchair space available"
            : "✕ No wheelchair space"}</p>

        </div>
      )}

      {/* Boarding button */}
      {tripStatus === "boarding" && (
        <button
          className="status-button"
          onClick={confirmBoarding}
        >
          Confirm Boarding
        </button>
      )}

      {/* Arrival information */}
      {tripStatus === "arrived" && (
        <div className="status-card">

          <h3>Trip Complete</h3>
          <p>You have reached your destination.</p>

          <button
            className="status-button"
            onClick={finishTrip}
          >
            Finish Trip
          </button>

        </div>
      )}

      {/* Assistance */}
      {tripStatus !== "arrived" && (
        <button
          className="assistance-button"
          onClick={() => navigate("/support", { state: { autoStart: true } })}
        >
          Request Assistance
        </button>
      )}

      {/* Prototype controls: not part of the passenger app */}
      {tripStatus === "confirmed" && (
        <details className="sim-panel">
          <summary>Prototype controls (for reviewers)</summary>
          <p>These buttons simulate events that would normally come from the vehicle system.</p>
          <button type="button" onClick={() => simulate("delay")}>
            Simulate {disruptions.delay.minutes}-minute delay
          </button>
          <button type="button" onClick={() => simulate("cancel")}>
            Simulate cancellation
          </button>
          <button type="button" onClick={() => setSeconds(0)}>
            Skip wait (vehicle arrives now)
          </button>
        </details>
      )}

      <ReadAloudButton text={summary} className="read-aloud-button" />

    </main>
  )
}