import { speak, stopSpeaking, useSpeaking } from "../utils/speech.js"

export default function ReadAloudButton({ text, className = "flow-link" }) {
  const speaking = useSpeaking()

  return (
    <button
      type="button"
      className={className}
      onClick={() => (speaking ? stopSpeaking() : speak(text))}
    >
      {speaking ? "Stop Reading" : "Read Aloud"}
    </button>
  )
}
