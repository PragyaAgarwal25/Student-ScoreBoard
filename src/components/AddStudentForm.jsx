import { useState, useRef } from 'react'

function AddStudentForm({ onAdd }) {
  const [name, setName]   = useState('')
  const [score, setScore] = useState('')
  const [error, setError] = useState('')
  const nameRef = useRef()

  function handleSubmit() {
    const trimmedName = name.trim()
    const parsedScore = parseInt(score)

    if (!trimmedName) {
      setError('Please enter a student name.')
      return
    }
    if (isNaN(parsedScore) || parsedScore < 0 || parsedScore > 100) {
      setError('Score must be between 0 and 100.')
      return
    }

    onAdd(trimmedName, parsedScore)
    setName('')
    setScore('')
    setError('')
    nameRef.current?.focus()
  }

  function handleKey(e) {
    if (e.key === 'Enter') handleSubmit()
  }

  return (
    <div className="form-card">
      <p className="form-title">Add New Student</p>
      <div className="form-row">
        <div className="input-group">
          <label htmlFor="student-name">Full Name</label>
          <input
            id="student-name"
            ref={nameRef}
            type="text"
            placeholder="e.g. Riya Patel"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>

        <div className="input-group score-field">
          <label htmlFor="student-score">Score (0–100)</label>
          <input
            id="student-score"
            type="number"
            placeholder="75"
            min={0}
            max={100}
            value={score}
            onChange={e => setScore(e.target.value)}
            onKeyDown={handleKey}
          />
        </div>

        <button className="btn-add" onClick={handleSubmit}>
          + Add Student
        </button>
      </div>

      {error && (
        <p style={{ marginTop: '8px', fontSize: '0.75rem', color: '#ef5350' }}>
          {error}
        </p>
      )}
    </div>
  )
}

export default AddStudentForm
