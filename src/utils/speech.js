import { useContext, useEffect, useRef, useSyncExternalStore } from "react"
import { TripContext } from "../context/TripContext"

let pending = null     // timer for speech that is about to start
let current = null     // keeps the utterance alive; some browsers stop speech if it is garbage collected
let token = 0          // changes every time speech is started or stopped, so old events are ignored
let speaking = false
const listeners = new Set()

function canSpeak() {
  return typeof window !== "undefined" && "speechSynthesis" in window
}

function setSpeaking(value) {
  if (speaking === value) return
  speaking = value
  listeners.forEach((listener) => listener())
}

// Stops anything being spoken and anything about to be spoken.
export function stopSpeaking() {
  token++
  clearTimeout(pending)
  if (canSpeak()) window.speechSynthesis.cancel()
  setSpeaking(false)
}

// Speaks text with the browser's built-in speech. Does nothing if the browser has none.
// onStart is called once the speech has been handed to the browser.
export function speak(text, onStart) {
  if (!canSpeak() || !text) return
  stopSpeaking()
  const mine = token
  setSpeaking(true)
  // Chrome can silently drop speech that starts right after cancel(), so wait a moment first.
  pending = setTimeout(() => {
    const utterance = new SpeechSynthesisUtterance(text.replace(/\s+/g, " ").trim())
    utterance.lang = "en-US"
    utterance.rate = 0.9
    const finished = () => {
      if (mine === token) setSpeaking(false)
    }
    utterance.onend = finished
    utterance.onerror = finished
    current = utterance
    window.speechSynthesis.speak(current)
    if (onStart) onStart()
    // If the browser never starts speaking (for example, no voice installed), reset the button
    setTimeout(() => {
      const synth = window.speechSynthesis
      if (mine === token && !synth.speaking && !synth.pending) setSpeaking(false)
    }, 2000)
  }, 150)
}

// True while something is being read aloud (used to turn Read Aloud into Stop Reading)
export function useSpeaking() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => speaking
  )
}

// If the passenger turned on automatic read-aloud, reads a screen once when they arrive on it.
// It never repeats on its own: the passenger presses Read Aloud to hear it again.
export function useAutoRead(text) {
  const { autoRead } = useContext(TripContext)
  const alreadyRead = useRef(false)
  useEffect(() => {
    if (!autoRead || !text || alreadyRead.current) return
    speak(text, () => {
      alreadyRead.current = true
    })
  }, [autoRead, text])
}
