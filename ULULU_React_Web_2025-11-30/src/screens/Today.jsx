
import React, { useState } from 'react'
import { useStore } from '../state/store'

export default function Today({ onNext }){
  const { state, dispatch } = useStore()
  const workout = state.workouts[state.workoutIndex]
  const workoutId = `${workout.dayCode}_w${workout.week}`
  const [inputs, setInputs] = useState({})
  const [pumpByExercise, setPumpByExercise] = useState({})

  return (
    <div className='container'>
      {workout.exercises.map((item, index)=>{
        const sets = Array.from({length: item.sets}, (_,i)=>i+1)
        const exName = item.exerciseId.split('_').slice(1).join(' ')
        return (
          <div key={item.exerciseId} className='card'>
            <h3>{exName}</h3>
            <div className='small'>Target reps: {item.targetReps}</div>
            {sets.map(setNum => (
              <div key={setNum} className='row'>
                <div style={{width:60}}>Set {setNum}</div>
                <input className='input' placeholder='kg' type='number'
                  onChange={(e)=> setInputs(p=> ({...p, [`${index}_${setNum}_w`]: e.target.value}))} />
                <input className='input' placeholder='reps' type='number'
                  onChange={(e)=> setInputs(p=> ({...p, [`${index}_${setNum}_r`]: e.target.value}))} />
                <div style={{flex:1}}>
                  <div className='small'>RPE (6–10)</div>
                  <input type='range' min='6' max='10' step='0.5' className='slider'
                    value={inputs[`${index}_${setNum}_e`] || 8}
                    onChange={(e)=> setInputs(p=> ({...p, [`${index}_${setNum}_e`]: parseFloat(e.target.value)}))} />
                  <div className='small'>Current: {inputs[`${index}_${setNum}_e`] || 8}</div>
                </div>
                <button onClick={()=>{
                  const weight = parseFloat(inputs[`${index}_${setNum}_w`]||'0')
                  const reps = parseInt(inputs[`${index}_${setNum}_r`]||'0')
                  const rpe = parseFloat(inputs[`${index}_${setNum}_e`]||'8')
                  const pump = pumpByExercise[item.exerciseId] || 0
                  dispatch({ type:'LOG_SET', payload: { workoutId, exerciseId: item.exerciseId, date: new Date().toISOString(), setNumber: setNum, weight, reps, rpe, pump } })
                }}>Save set</button>
              </div>
            ))}
            <div style={{marginTop:8}}>
              <div className='small'>PUMP (0–3)</div>
              <input type='range' min='0' max='3' step='1' className='slider'
                value={pumpByExercise[item.exerciseId] || 0}
                onChange={(e)=> setPumpByExercise(p=> ({...p, [item.exerciseId]: parseInt(e.target.value)}))} />
              <div className='small'>Current: {pumpByExercise[item.exerciseId] || 0}</div>
            </div>
          </div>
        )
      })}
      <div className='footerBtns'>
        <button onClick={onNext}>Next: Metrics</button>
      </div>
    </div>
  )
}
