import { useState } from "react";
import { preferences as defaultpreferences} from "../data/DummyData.js";
import { TripContext } from "./TripContext";

const startPreferences = {}

defaultpreferences.forEach((item) => {
    startPreferences[item.id] = item.savedDefault
})

function loadSaved(key, fallback) {
    try {
        const raw = localStorage.getItem(key)
        return raw === null ? fallback : { ...fallback, ...JSON.parse(raw) }
    } catch {
        return fallback
    }
}

export function TripProvider({ children }){
    const [destination, setDestination] = useState("");
    const [preferences, setPreferences] = useState(() => loadSaved("accessibilityPreferences", startPreferences));
    const [autoRead, setAutoRead] = useState(() => loadSaved("autoRead", { on: false }).on);
    const [selectedTripId, setSelectedTripId] = useState(null);
    const [tripStatus, setTripStatus] = useState(null);
    const [disruption, setDisruption] = useState(null);
    const [acceptedDelay, setAcceptedDelay] = useState(0);
    const [notice, setNotice] = useState("");
    const [supportStatus, setSupportStatus] = useState(null);
    const [supportAttempts, setSupportAttempts] = useState(0);

    function clearTrip() {
        setSelectedTripId(null)
        setTripStatus(null)
        setDisruption(null)
        setAcceptedDelay(0)
        setNotice("")
    }

    const contextValue = {
        destination,
        preferences,
        autoRead,
        selectedTripId,
        tripStatus,
        disruption,
        acceptedDelay,
        notice,
        supportStatus,
        supportAttempts,
        setDestination,
        setPreferences,
        setAutoRead,
        setSelectedTripId,
        setTripStatus,
        setDisruption,
        setAcceptedDelay,
        setNotice,
        setSupportStatus,
        setSupportAttempts,
        clearTrip
    };

    return (
        <TripContext.Provider value={contextValue}>
            {children}
        </TripContext.Provider>
    )
}
