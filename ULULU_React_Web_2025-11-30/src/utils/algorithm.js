
export function clamp(x, a, b){ return Math.max(a, Math.min(b, x)); }
export function targetRPE(ex){ return ex.type === 'compound' ? 8.5 : 9.0; }

function scale01(x, min, max){ return (x - min) / (max - min); }

function computeVAI(ex, setLogs, metrics, trendScore){
  const rpes = setLogs.map(s=>s.rpe)
  const rpeAvg = rpes.length ? rpes.reduce((a,b)=>a+b,0)/rpes.length : targetRPE(ex)
  const rpeGap = clamp(targetRPE(ex) - rpeAvg, -2, 2)
  const m = ex.muscleGroups[0]
  const pump = (metrics.pump?.[m] ?? 0)
  const soreness = (metrics.soreness?.[m] ?? 0)
  const pumpScaled = scale01(pump, 0, 3) - 0.5
  const soreScaled = 0.5 - scale01(soreness, 0, 3)
  const w_rpe=0.6, w_pump=0.2, w_sore=0.4, w_trend=0.2
  return w_rpe*rpeGap + w_pump*pumpScaled + w_sore*soreScaled + w_trend*trendScore
}

function mapVAIToSetDelta(vai, fatigueFlag){
  if (fatigueFlag) return -1
  if (vai >= 0.8) return +2
  if (vai >= 0.4) return +1
  if (vai <= -0.8) return -2
  if (vai <= -0.4) return -1
  return 0
}

export function adjustPrescription(ex, lastPrescription, lastLogs, metrics, weeklyCaps, currentWeeklySets, trendScore){
  const m = ex.muscleGroups[0]
  const rpeAvg = lastLogs.length ? lastLogs.reduce((a,b)=>a+b.rpe,0)/lastLogs.length : targetRPE(ex)
  const fatigueFlag = (metrics.soreness?.[m] ?? 0) >= 2 || rpeAvg >= 9.5
  const vai = computeVAI(ex, lastLogs, metrics, trendScore)
  let deltaSets = mapVAIToSetDelta(vai, fatigueFlag)
  deltaSets = clamp(deltaSets, -2, +2)
  const proposedSets = clamp(lastPrescription.sets + deltaSets, 2, 8)
  const cap = (weeklyCaps[m]?.max ?? 20)
  const minCap = (weeklyCaps[m]?.min ?? 8)
  const projectedWeekly = (currentWeeklySets[m] || 0) - lastPrescription.sets + proposedSets
  let finalSets = proposedSets
  if (projectedWeekly > cap) finalSets = Math.max(lastPrescription.sets, proposedSets - 1)
  if (projectedWeekly < minCap) finalSets = Math.max(proposedSets, lastPrescription.sets + 1)
  let rep = lastPrescription.targetReps
  const target = targetRPE(ex)
  if (rpeAvg <= target - 1.0 && (metrics.pump?.[m] ?? 0) <= 1) rep = Math.min(rep + 1, ex.repRange.max)
  if (rpeAvg >= target + 1.0 || (metrics.soreness?.[m] ?? 0) >= 2) rep = Math.max(rep - 1, ex.repRange.min)
  return { ...lastPrescription, sets: finalSets, targetReps: rep,
    notes: fatigueFlag ? 'Volume trimmed due to fatigue' : (vai >= 0.4 ? 'Capacity ↑' : (vai <= -0.4 ? 'Manage fatigue' : 'Hold'))
  }
}
