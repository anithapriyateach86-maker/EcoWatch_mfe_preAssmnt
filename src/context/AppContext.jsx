import React, { createContext, useContext, useReducer } from 'react'
import { incidents as seedIncidents } from '../data/seed'

const A = {
  ADD_INCIDENT:         'ADD_INCIDENT',
  ADD_VOLUNTEER:        'ADD_VOLUNTEER',
  INCREMENT_VOLUNTEERS: 'INCREMENT_VOLUNTEERS',
  SET_NOTIFICATION:     'SET_NOTIFICATION',
  CLEAR_NOTIFICATION:   'CLEAR_NOTIFICATION',
}

const initialState = {
  incidents:    seedIncidents,
  volunteers:   [],
  notification: null,
}

function reducer(state, action) {
  switch (action.type) {
    case A.ADD_INCIDENT:
      return { ...state, incidents: [action.payload, ...state.incidents] }

    case A.ADD_VOLUNTEER:
      return { ...state, volunteers: [...state.volunteers, action.payload] }

    case A.INCREMENT_VOLUNTEERS:
      return {
        ...state,
        incidents: state.incidents.map((inc) =>
          inc.id === action.payload ? { ...inc, volunteers: inc.volunteers + 1 } : inc
        ),
      }

    case A.SET_NOTIFICATION:
      return { ...state, notification: action.payload }

    case A.CLEAR_NOTIFICATION:
      return { ...state, notification: null }

    default:
      return state
  }
}

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  const addIncident = (incident) => dispatch({ type: A.ADD_INCIDENT, payload: incident })
  const addVolunteer = (volunteer) => dispatch({ type: A.ADD_VOLUNTEER, payload: volunteer })
  const incrementVolunteers = (incidentId) => dispatch({ type: A.INCREMENT_VOLUNTEERS, payload: incidentId })
  const showNotification = (message, type = 'success') => {
    dispatch({ type: A.SET_NOTIFICATION, payload: { message, type } })
    setTimeout(() => dispatch({ type: A.CLEAR_NOTIFICATION }), 4000)
  }

  return (
    <AppContext.Provider value={{ ...state, addIncident, addVolunteer, incrementVolunteers, showNotification }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>')
  return ctx
}
