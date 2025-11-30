
import React, { useState } from 'react'
import { useStore } from '../state/store'

const muscles = ['lats','forearms','hamstrings','calves','rear_delts','glutes','core','shoulders','chest','triceps','tibialis','adductors']

export default function Metrics({ onNext }){
  const { state, dispatch } = useStore()
  const workout = state.workouts[state.workoutIndex]
  const workoutId = `${workout.dayCode}_w${workout.week}`
  const [soreness, setSoreness] = useState({})
  const [pump, setPump] = useState({})

  return (
    <div className='container'>
      <div className='card'>
        <h3>Soreness (0 none, 1 mild, 2 moderate, 3 high)</h3>
        {muscles.map(m => (
          <div key={m} className='row'>
            <div style={{width:120}}>{m}</div>
            <input type='range' min='0' max='3' step='1' className='slider'
              value={soreness[m] || 0}
              onChange={(e)=> setSoreness(p=> ({...p, [m]: parseInt(e.target.value)}))} />
            <div className='small'>{soreness[m] || 0}</div>
          </div>
        ))}
      </div>

      <div className='card'>
        <h3>Pump (0 none, 1 mild, 2 solid, 3 high)</h3>
        {muscles.map(m => (
          <div key={m} className='row'>
            <div style={{width:120}}>{m}</div>
            <input type='range' min='0' max='3' step='1' className='slider'
              value={pump[m] || 0}
              onChange={(e)=> setPump(p=> ({...p, [m]: parseInt(e.target.value)}))} />
            <div className='small'>{pump[m] || 0}</div>
          </div>
        ))}
      </div>

      <div className='footerBtns'>
        <button onClick={()=>{
          dispatch({ type:'SAVE_METRICS', payload: { workoutId, date: new Date().toISOString(), soreness, pump } })
          dispatch({ type:'ADJUST_NEXT', payload: { workoutId,
            weeklyCaps: { lats:{min:12,max:20}, hamstrings:{min:10,max:16}, calves:{min:8,max:16}, forearms:{min:6,max:12}, rear_delts:{min:6,max:12}, glutes:{min:8,max:14} },
            currentWeeklySets: { lats: 12, hamstrings: 10, calves: 8, forearms: 6, rear_delts: 6, glutes: 8 }
          } })
          onNext()
        }}>Save & Preview Next</button>
      </div>
    </div>
  )
}
