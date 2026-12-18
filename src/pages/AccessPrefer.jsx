import { useContext, useState } from "react"
import { TripContext } from "../context/TripContext"
import { preferences as preferenceData } from "../data/DummyData.js"
import "../style/AccessPrefer.css"

const options = [
  { id: "stepFree", label: "Step-free route" },
  { id: "ramp", label: "Ramp access" },
  { id: "wheelchairSpace", label: "Wheelchair space" },
  { id: "walking", label: "Allow walking" }
]

export default function AccessPrefer() {
  const { preferences, setPreferences, autoRead, setAutoRead } = useContext(TripContext)

  const [draft, setDraft] = useState({ ...preferences })
  const [saved, setSaved] = useState("")

  function togglePreference(id) {
    setDraft(previous => ({
      ...previous,
      [id]: !previous[id]
    }))

    setSaved("")
  }

  function savePreferences() {
    setPreferences({ ...draft })

    try {
      localStorage.setItem("accessibilityPreferences", JSON.stringify(draft))
    } catch {
      // Saving is optional; preferences still apply for this visit
    }

    setSaved("Preferences saved successfully.")
  }

  function resetPreferences() {
    const defaults = {}
    preferenceData.forEach((item) => {
      defaults[item.id] = item.savedDefault
    })

    setDraft(defaults)
    setPreferences(defaults)
    try {
      localStorage.removeItem("accessibilityPreferences")
    } catch {
      // Nothing saved to remove
    }
    setSaved("Preferences reset to the defaults.")
  }

  // Applies right away and is remembered in this browser
  function toggleAutoRead() {
    const next = !autoRead
    setAutoRead(next)
    try {
      localStorage.setItem("autoRead", JSON.stringify({ on: next }))
    } catch {
      // Setting still applies for this visit
    }
  }

  return (
    <main className="settings-page">

      <h1>Settings</h1>

      <p>
        Set your accessibility preferences for future trips.
      </p>

      <h2 id="accessibility-heading" className="settings-heading">
          Accessibility Preferences
        </h2>

        <fieldset
          className="settings-card"
          aria-labelledby="accessibility-heading"
>
        {options.map(option => (
          <label className="settings-row" key={option.id}>

            <span>{option.label}</span>

            <input
              className="settings-toggle"
              type="checkbox"
              role="switch"
              checked={!!draft[option.id]}
              onChange={() => togglePreference(option.id)}
            />

          </label>
        ))}

      </fieldset>

      <button
        className="save-settings-button"
        onClick={savePreferences}
      >
        Save Preferences
      </button>

      {saved && (
        <p className="settings-feedback" role="status">
          {saved}
        </p>
      )}

      <h2 id="audio-heading" className="settings-heading">
        Audio
      </h2>

      <fieldset className="settings-card" aria-labelledby="audio-heading">
        <label className="settings-row">
          <span>Read screens and updates aloud automatically</span>
          <input
            className="settings-toggle"
            type="checkbox"
            role="switch"
            checked={autoRead}
            onChange={toggleAutoRead}
          />
        </label>
        <p className="settings-note">
          Applies right away. A Read Aloud button is also on most screens.
        </p>
      </fieldset>

      <button
        className="reset-settings-button"
        onClick={resetPreferences}
      >
        Reset Preferences
      </button>

    </main>
  )
}