export default function StudentList({ students, total, onEdit, onDelete }) {
  if (!students.length) {
    return <p className="empty">{total ? "No students match your search." : "No students yet. Register the first one!"}</p>;
  }
  return (
    <table>
      <thead>
        <tr><th>Name</th><th>Email</th><th>Phone</th><th>Course</th><th>Year</th><th>Actions</th></tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td data-label="Name">{s.name}</td>
            <td data-label="Email">{s.email}</td>
            <td data-label="Phone">{s.phone}</td>
            <td data-label="Course">{s.course}</td>
            <td data-label="Year">{s.year}</td>
            <td data-label="Actions" className="actions">
              <button className="ghost" onClick={() => onEdit(s)}>Edit</button>
              <button className="danger" onClick={() => onDelete(s)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
