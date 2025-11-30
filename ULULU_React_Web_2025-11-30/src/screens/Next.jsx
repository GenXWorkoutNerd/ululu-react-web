
import React from 'react'
import { useStore } from '../state/store'

export default function Next(){
  const { state } = useStore()
  const workout = state.workouts[state.workoutIndex]
  const workoutId = `${workout.dayCode}_w${workout.week}`
  const data = state.prescriptions.filter(p => p.workoutId === workoutId)

  return (
    <div className='container'>
      <div className='card'>
        <h3>Next Workout – Adjusted ({workout.dayCode})</h3>
        <ul className='list'>
          {data.map(item => (
            <li key={item.exerciseId}>
              <strong>{item.exerciseId.split('_').slice(1).join(' ')}</strong> — Sets: {item.sets}, Target Reps: {item.targetReps} {item.notes?`— ${item.notes}`:''}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
