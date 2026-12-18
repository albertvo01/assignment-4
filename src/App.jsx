import './App.css'
import './style/Global.css'
import './style/Variables.css'
import './style/Buttons.css'
import './style/Cards.css'
import './style/Navigation.css'
import './style/Disruption.css'
import { Route, Routes } from 'react-router-dom'

import PlanTrip from './pages/PlanTrip.jsx'
import RouteResults from './pages/RouteResults.jsx'
import TripConfirm from './pages/TripConfirm.jsx'
import TripStatus from './pages/TripStatus.jsx'
import DisruptionAlert from './pages/DisruptionAlert.jsx'
import SupportRequest from './pages/SupportRequest.jsx'
import RecoveryOptions from './pages/RecoveryOptions.jsx'
import AccessPrefer from './pages/AccessPrefer.jsx'
import Layout from './components/Layout.jsx'

export default function App() {

  return (
    <Routes>
      <Route element={<Layout />}> 
        <Route path="/" element={<PlanTrip />} /> 
        <Route path="/results" element={<RouteResults />} />
        <Route path="/confirm" element={<TripConfirm />} />
        <Route path="/status" element={<TripStatus />} />
        <Route path="/alert" element={<DisruptionAlert />} />
        <Route path="/support" element={<SupportRequest />} />
        <Route path="/recovery" element={<RecoveryOptions />} />
        <Route path="/access" element={<AccessPrefer />} />
        <Route path="*" element={<p> Page not found </p>} />
      </Route>  
    </Routes>
  )
}