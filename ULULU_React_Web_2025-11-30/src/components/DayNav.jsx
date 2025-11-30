
import React from 'react'
import { useStore } from '../state/store'

const labels = ['U1','L1','U2','L2','U3']
export default function DayNav(){
  const { state, dispatch } = useStore()
  return (
    <div className='daynav'>
      {labels.map((l, idx) => (
        <button key={l} className={state.workoutIndex===idx?'active':''}
          onClick={()=> dispatch({ type:'SET_WORKOUT_INDEX', payload: idx })}>{l}</button>
      ))}
    </div>
  )
}
