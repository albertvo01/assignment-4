// True when a trip has everything the passenger's accessibility preferences ask for.
export function matchesPreferences(trip, preferences) {
  return (!preferences.stepFree || trip.stepFree) &&
    (!preferences.ramp || trip.ramp) &&
    (!preferences.wheelchairSpace || trip.wheelchairSpace) &&
    (preferences.walking || !trip.walking)
}

// Other rides the passenger could switch to: they meet the preferences, exclude the current trip,
// and are listed by earliest arrival first.
export function getAlternatives(trips, currentTripId, preferences) {
  const toMinutes = (t) => {
    const [, h, m, ap] = t.match(/^(\d+):(\d+)\s*(AM|PM)$/i)
    return (Number(h) % 12) * 60 + Number(m) + (ap.toUpperCase() === "PM" ? 720 : 0)
  }
  return trips
    .filter((trip) => trip.trip !== currentTripId && matchesPreferences(trip, preferences))
    .sort((a, b) => toMinutes(a.arrival) - toMinutes(b.arrival))
}

// Plain-text list of a trip's accessibility features, used when reading aloud.
export function featureText(trip) {
  return [
    trip.stepFree ? "Step-free access." : "No step-free access.",
    trip.ramp ? "Ramp available." : "No ramp available.",
    trip.wheelchairSpace ? "Wheelchair space available." : "No wheelchair space.",
    trip.walking ? "Walking required." : "No walking required."
  ].join(" ")
}
