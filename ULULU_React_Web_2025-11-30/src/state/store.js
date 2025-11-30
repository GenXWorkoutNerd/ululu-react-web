
import React, { createContext, useContext, useReducer } from 'react'
import exercises from '../data/exercises.json'
import workouts from '../data/workouts.json'
import { adjustPrescription } from '../utils/algorithm'

const initial = {
  week: 1,
  workouts,
  exercises,
  logs: [],
  metrics: [],
  prescriptions: workouts.flatMap(w => w.exercises.map(e => ({
    workoutId: `${w.dayCode}_w${w.week}`,
    exerciseId: e.exerciseId,
    sets: e.sets,
    targetReps: e.targetReps,
    notes: e.notes
  }))),
  workoutIndex: 0
}

function reducer(state, action){
  switch(action.type){
    case 'LOG_SET':
      return { ...state, logs: [...state.logs, action.payload] }
    case 'SAVE_METRICS':
      return { ...state, metrics: [...state.metrics, action.payload] }
    case 'ADJUST_NEXT': {
      const { workoutId, weeklyCaps, currentWeeklySets } = action.payload
      const metrics = state.metrics.find(m => m.workoutId === workoutId) || { soreness:{}, pump:{} }
      const logsByEx = {}
      state.logs.filter(l => l.workoutId === workoutId).forEach(l => {
        logsByEx[l.exerciseId] = logsByEx[l.exerciseId] || []
        logsByEx[l.exerciseId].push(l)
      })
      const prescriptions = state.prescriptions.map(p => {
        if (p.workoutId !== workoutId) return p
        const ex = state.exercises.find(e => e.id === p.exerciseId)
        const trendScore = 0
        return adjustPrescription(ex, p, logsByEx[p.exerciseId] || [], metrics, weeklyCaps, currentWeeklySets, trendScore)
      })
      return { ...state, prescriptions }
    }
    case 'SET_WORKOUT_INDEX':
      return { ...state, workoutIndex: action.payload }
    default:
      return state
  }
}

const Ctx = createContext({ state: initial, dispatch: ()=>{} })
export function StoreProvider({ children }){
  const [state, dispatch] = useReducer(reducer, initial)
  return <Ctx.Provider value={{state, dispatch}}>{children}</Ctx.Provider>
}
export function useStore(){ return useContext(Ctx) }
