// Adds minutes to a time string such as "9:20 AM" and returns it in the same format.
export function addMinutes(time, minutes) {
  const [, hh, mm, ap] = time.match(/^(\d+):(\d+)\s*(AM|PM)$/i)
  let total = (Number(hh) % 12) * 60 + Number(mm) + (ap.toUpperCase() === "PM" ? 720 : 0) + minutes
  total = ((total % 1440) + 1440) % 1440
  const h24 = Math.floor(total / 60)
  const m = String(total % 60).padStart(2, "0")
  return `${h24 % 12 || 12}:${m} ${h24 >= 12 ? "PM" : "AM"}`
}
