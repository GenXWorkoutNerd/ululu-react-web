
import React, { useState } from 'react'
import { StoreProvider } from './state/store'
import DayNav from './components/DayNav.jsx'
import Today from './screens/Today.jsx'
import Metrics from './screens/Metrics.jsx'
import Next from './screens/Next.jsx'
import History from './screens/History.jsx'

export default function App(){
  const [screen, setScreen] = useState('today')
  return (
    <StoreProvider>
      <div className='header'>
        <h2 style={{margin:0}}>ULULU Auto-Regulator</h2>
        <DayNav />
        <div style={{marginLeft:'auto', display:'flex', gap:8}}>
          <button onClick={()=> setScreen('today')}>Today</button>
          <button onClick={()=> setScreen('metrics')}>Metrics</button>
          <button onClick={()=> setScreen('next')}>Next</button>
          <button onClick={()=> setScreen('history')}>History</button>
        </div>
      </div>
      {screen==='today' && <Today onNext={()=> setScreen('metrics')} />}
      {screen==='metrics' && <Metrics onNext={()=> setScreen('next')} />}
      {screen==='next' && <Next />}
      {screen==='history' && <History />}
    </StoreProvider>
  )
}
