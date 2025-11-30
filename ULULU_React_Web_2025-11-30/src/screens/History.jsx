
import React from 'react'
import { useStore } from '../state/store'

export default function History(){
  const { state } = useStore()
  const data = state.logs
  return (
    <div className='container'>
      <div className='card'>
        <h3>History</h3>
        <ul className='list'>
          {data.map((item, idx) => (
            <li key={idx}>
              {item.exerciseId.split('_').slice(1).join(' ')} — Set {item.setNumber}: {item.weight} kg, {item.reps} reps, RPE {item.rpe}{typeof item.pump!=='undefined'?`, Pump ${item.pump}`:''}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
