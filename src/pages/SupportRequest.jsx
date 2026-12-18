import { useContext, useEffect, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { TripContext } from "../context/TripContext"
import { trips, support } from "../data/DummyData"
import { useAutoRead } from "../utils/speech.js"
import ReadAloudButton from "../components/ReadAloudButton.jsx"
import "../style/Disruption.css"

const statusText = {
  confirmed: "Vehicle approaching",
  boarding: "Vehicle has arrived",
  inTransit: "Traveling to destination",
  arrived: "Destination reached"
}

export default function SupportRequest() {
  const {
    selectedTripId, tripStatus, supportStatus, setSupportStatus, supportAttempts, setSupportAttempts
  } = useContext(TripContext)
  const location = useLocation()
  const navigate = useNavigate()

  const trip = trips.find((t) => t.trip === selectedTripId)

  const [messages, setMessages] = useState([{ from: "operator", text: support.reply }])
  const [draft, setDraft] = useState("")
  const [error, setError] = useState("")

  // Arriving from a "Request Assistance" button starts connecting right away
  useEffect(() => {
    if (location.state?.autoStart) {
      // Use the flag once, so ending the session later does not reconnect
      navigate(location.pathname, { replace: true, state: null })
      if (supportStatus === null) setSupportStatus("connecting")
    }
  }, [location.state, location.pathname, supportStatus, setSupportStatus, navigate])

  // Simulated connection. The first attempt finds no free operator; the next one connects.
  useEffect(() => {
    if (supportStatus !== "connecting") return
    const timer = setTimeout(() => {
      if (supportAttempts === 0) {
        setSupportAttempts(1)
        setSupportStatus("unavailable")
      } else {
        setSupportStatus("connected")
      }
    }, support.connectingSeconds * 1000)
    return () => clearTimeout(timer)
  }, [supportStatus, supportAttempts, setSupportAttempts, setSupportStatus])

  // Simulated operator reply to the last passenger message
  useEffect(() => {
    const last = messages[messages.length - 1]
    if (supportStatus !== "connected" || last.from !== "you") return
    const timer = setTimeout(() => {
      setMessages((prev) => [...prev, { from: "operator", text: "Thanks, I have your message and I am looking into it now." }])
    }, 1500)
    return () => clearTimeout(timer)
  }, [messages, supportStatus])

  const headline = {
    connecting: "Connecting you to an operator.",
    unavailable: "No operator is available right now. You can try again or request a callback.",
    connected: `You are connected to ${support.operatorName}.`,
    callback: `Callback requested. An operator will call you in about ${support.callbackMinutes} minutes.`
  }[supportStatus] ?? "Contact a remote operator for help with your trip."

  useAutoRead(headline)

  function start() {
    setSupportStatus("connecting")
  }

  function reset() {
    setSupportStatus(null)
    setSupportAttempts(0)
    setMessages([{ from: "operator", text: support.reply }])
    setError("")
  }

  function send() {
    const text = draft.trim()
    if (!text) {
      setError("Type a message before sending.")
      return
    }
    setError("")
    setMessages((prev) => [...prev, { from: "you", text }])
    setDraft("")
  }

  return (
    <main className="flow-page">
      <h1>Help</h1>

      <div
        className={supportStatus === "unavailable" ? "alert-banner" : "flow-card"}
        role={supportStatus === "unavailable" ? "alert" : "status"}
      >
        {supportStatus === "connecting" && <span className="spinner" aria-hidden="true" />}
        <p>{headline}</p>
      </div>

      {supportStatus === null && (
        <>
          <button className="flow-primary" type="button" onClick={start}>
            Contact Operator
          </button>
          <button className="flow-secondary" type="button" onClick={() => setSupportStatus("callback")}>
            Request Callback
          </button>
        </>
      )}

      {supportStatus === "connecting" && (
        <button className="flow-secondary" type="button" onClick={reset}>
          Cancel Request
        </button>
      )}

      {supportStatus === "unavailable" && (
        <>
          <button className="flow-primary" type="button" onClick={start}>
            Try Again
          </button>
          <button className="flow-secondary" type="button" onClick={() => setSupportStatus("callback")}>
            Request Callback
          </button>
          <button className="flow-secondary" type="button" onClick={reset}>
            Cancel Request
          </button>
        </>
      )}

      {supportStatus === "connected" && (
        <section className="flow-card" aria-labelledby="chat-heading">
          <h2 id="chat-heading">Text with {support.operatorName}</h2>
          <div className="chat-log" role="log" aria-live="polite">
            {messages.map((m, i) => (
              <p key={i} className={m.from === "you" ? "chat-you" : "chat-operator"}>
                <strong>{m.from === "you" ? "You" : support.operatorName}: </strong>
                {m.text}
              </p>
            ))}
          </div>
          <label htmlFor="support-message">Message to operator</label>
          <input
            id="support-message"
            className="chat-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
          />
          {error && <p className="trip-error" role="alert">{error}</p>}
          <button className="flow-primary" type="button" onClick={send}>
            Send
          </button>
          <button className="flow-secondary" type="button" onClick={reset}>
            End Session
          </button>
        </section>
      )}

      {supportStatus === "callback" && (
        <button className="flow-secondary" type="button" onClick={reset}>
          Cancel Callback
        </button>
      )}

      <section className="flow-card" aria-labelledby="shared-heading">
        <h2 id="shared-heading">Trip details shared with the operator</h2>
        {trip && tripStatus ? (
          <>
            <p>Route {trip.route} to {trip.destinations}</p>
            <p>Status: {statusText[tripStatus]}</p>
          </>
        ) : (
          <p>No active trip.</p>
        )}
      </section>

      {trip && tripStatus && (
        <button className="flow-link" type="button" onClick={() => navigate("/status")}>
          Back to Trip Status
        </button>
      )}

      <ReadAloudButton text={headline} />
    </main>
  )
}
