import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navigation from './Navigation.jsx'
import { stopSpeaking } from "../utils/speech.js"
 
export default function Layout() {
    const { pathname } = useLocation()
    const firstRender = useRef(true)
 
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false
            return
        }
        const heading = document.querySelector("main h1")
        if (heading) {
            heading.setAttribute("tabindex", "-1")
            heading.focus()
        }
    }, [pathname])
 
    useEffect(() => stopSpeaking, [pathname])
 
    return (
        <>
            <Navigation />
            <Outlet />
        </>
    )
}
 