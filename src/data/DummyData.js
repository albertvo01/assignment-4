// 
export const trips = [
    {
        trip : 1, 
        route : 11,
        origin : "",
        destinations : "W Campus and Library West Side",
        departure : "9:00 AM",
        arrival : "9:20 AM",
        stepFree : true,
        ramp : true,
        wheelchairSpace : true,
        accomadation : ["Requested", "Not Confirmed", "Confirmed"],
        estimate : "20 minutes",
        walking : false
    },
    {
        trip : 2, 
        route : 13,
        origin : "",
        destinations : "W Campus and Library West Side",
        departure : "9:00 AM",
        arrival : "9:25 AM",
        stepFree : true,
        ramp : true,
        wheelchairSpace : false,
        accomadation : ["Requested", "Not Confirmed", "Confirmed"],
        estimate : "25 minutes",
        walking : false
    },
    {
        trip : 3, 
        route : 15,
        origin : "",
        destinations : "W Campus and Library West Side",
        departure : "9:05 AM",
        arrival : "9:30 AM",
        stepFree : false,
        ramp : true,
        wheelchairSpace : true,
        accomadation : ["Requested", "Not Confirmed", "Confirmed"],
        estimate : "25 minutes",
        walking : false
    },
    {
        trip : 4, 
        route : 17,
        origin : "",
        destinations : "W Campus and Library West Side",
        departure : "9:10 AM",
        arrival : "9:35 AM",
        stepFree : true,
        ramp : true,
        wheelchairSpace : true,
        accomadation : ["Requested", "Not Confirmed", "Confirmed"],
        estimate : "25 minutes",
        walking : false
    },
    {
        trip : 5,
        route : 19,
        origin : "",
        destinations : "W Campus and Library West Side",
        departure : "9:10 AM",
        arrival : "9:35 AM",
        stepFree : false,
        ramp : false,
        wheelchairSpace : false,
        accomadation : ["Requested", "Not Confirmed", "Confirmed"],
        estimate : "25 minutes",
        walking : true
    }
]

//
export const stops = [
    { id : 1, name : "Bellflower & Abbeyfield SW"}, 
    { id : 2, name : "Bellflower & Atherton SW"}, 
    { id : 3, name :"Beach Dr & Dorms S"}, 
    { id : 4, name :"Beach Dr & W Campus S"}, 
    { id : 5, name :"W Campus and Library West Side"}
]

//
export const destinations = [
    "W Campus and Library West Side"
]

//
export const preferences = [
    { id : "stepFree", label : "Would you prefer route to be step free?", savedDefault : true},
    { id : "ramp", label : "Would you prefer access to a ramp in your route?", savedDefault : true},
    { id : "wheelchairSpace", label : "Would you prefer having wheelchair space?", savedDefault : true},
    { id : "walking", label : "Do you want to walk the remaining distance?", savedDefault : false}
]

// 
export const disruptions = {
    delay : { minutes : 10, title : "Your vehicle is delayed", description : "Your vehicle is running about 10 minutes late." },
    cancel : { title : "Your trip was cancelled", description : "Your vehicle will not be arriving." }
}

//
export const support = {
    connectingSeconds : 3,
    operatorName : "Operator Sam",
    reply : "Hi, this is Sam. I can see your trip. How can I help?",
    callbackMinutes : 5
}
