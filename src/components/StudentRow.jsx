import { useState } from 'react'

function ScoreBar({ score }) {
  const pct   = Math.min(100, Math.max(0, score))
  const color = pct >= 75 ? '#8bc34a' : pct >= 40 ? '#42a5f5' : '#ef5350'
  return (
    <div className="bar-wrap">
      <div className="bar-fill" style={{ width: pct + '%', backgroundColor: color }} />
    </div>
  )
}

function StudentRow({ student, rank, onScoreChange, onDelete }) {
  const [inputVal, setInputVal] = useState(String(student.score))
  const [flashing, setFlashing] = useState(false)
  const isPass = student.score >= 40

  function commitScore() {
    const n = parseInt(inputVal)
    if (!isNaN(n) && n >= 0 && n <= 100) {
      onScoreChange(student.id, n)
      triggerFlash()
    } else {
      setInputVal(String(student.score))
    }
  }

  function triggerFlash() {
    setFlashing(true)
    setTimeout(() => setFlashing(false), 500)
  }

  return (
    <tr className={flashing ? 'row-flash' : ''}>
      <td><span className="cell-rank">#{rank}</span></td>
      <td><span className="cell-name">{student.name}</span></td>
      <td>
        <div className="score-cell">
          <input
            className="score-input"
            type="number"
            min={0}
            max={100}
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            onBlur={commitScore}
            onKeyDown={e => e.key === 'Enter' && commitScore()}
          />
          <ScoreBar score={student.score} />
        </div>
      </td>
      <td>
        <span className={`badge ${isPass ? 'pass' : 'fail'}`}>
          {isPass ? 'Pass' : 'Fail'}
        </span>
      </td>
      <td>
        <button
          className="btn-delete"
          onClick={() => onDelete(student.id)}
          title="Remove student"
        >
          ×
        </button>
      </td>
    </tr>
  )
}

export default StudentRow
