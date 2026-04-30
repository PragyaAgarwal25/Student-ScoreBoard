import StudentRow from './StudentRow'

function StudentTable({ students, onScoreChange, onDelete }) {
  if (students.length === 0) {
    return (
      <div className="table-card">
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>No students yet. Add one above!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="table-card">
      <table className="scoreboard-table">
        <thead>
          <tr>
            <th className="col-rank">#</th>
            <th className="col-name">Student Name</th>
            <th className="col-score">Score</th>
            <th className="col-status">Status</th>
            <th className="col-action"></th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <StudentRow
              key={student.id}
              student={student}
              rank={index + 1}
              onScoreChange={onScoreChange}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
