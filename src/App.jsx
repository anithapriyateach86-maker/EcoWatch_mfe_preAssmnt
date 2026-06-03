import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar         from './components/common/Navbar'
import Notification   from './components/common/Notification'
import ErrorBoundary  from './ErrorBoundary'
import Dashboard        from './pages/Dashboard'
import IncidentDetail   from './pages/IncidentDetail'
import ReportIncident   from './pages/ReportIncident'
import VolunteerRegister from './pages/VolunteerRegister'
import NotFound         from './pages/NotFound'

export default function App() {
  return (
    <ErrorBoundary>
      <Navbar />
      <Notification />
      <Routes>
        <Route path="/"             element={<Dashboard />} />
        <Route path="/incident/:id" element={<IncidentDetail />} />
        <Route path="/report"       element={<ReportIncident />} />
        <Route path="/volunteer"    element={<VolunteerRegister />} />
        <Route path="*"             element={<NotFound />} />
      </Routes>
    </ErrorBoundary>
  )
}
