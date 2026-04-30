import { useState, useRef } from 'react'
import Header         from './components/Header'
import AddStudentForm from './components/AddStudentForm'
import StudentTable   from './components/StudentTable'

const INITIAL_STUDENTS = [
  { id: 1, name: 'Pooja Sharma',  score: 82 },
  { id: 2, name: 'Saksham Jain',   score: 37 },
  { id: 3, name: 'Siya Mittal',   score: 65 },
  { id: 4, name: 'Pragya Agarwal',  score: 91 },
  { id: 5, name: 'Arjun Singh',   score: 28 },
  { id: 6, name: 'Bhavya Sharma',    score: 74 },
]

function App() {
  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const nextId = useRef(INITIAL_STUDENTS.length + 1)

  // Add a new student
  function handleAdd(name, score) {
    const newStudent = { id: nextId.current++, name, score }
    setStudents(prev => [...prev, newStudent])
  }

  // Update a student's score
  function handleScoreChange(id, newScore) {
    setStudents(prev =>
      prev.map(s => s.id === id ? { ...s, score: newScore } : s)
    )
  }

  // Delete a student
  function handleDelete(id) {
    setStudents(prev => prev.filter(s => s.id !== id))
  }

  // Derived stats
  const passCount = students.filter(s => s.score >= 40).length
  const failCount = students.length - passCount
  const average   = students.length
    ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length)
    : 0

  return (
    <div className="app-wrapper">
      <Header
        total={students.length}
        pass={passCount}
        fail={failCount}
        avg={average}
      />
      <AddStudentForm onAdd={handleAdd} />
      <StudentTable
        students={students}
        onScoreChange={handleScoreChange}
        onDelete={handleDelete}
      />
    </div>
  )
}

export default App
