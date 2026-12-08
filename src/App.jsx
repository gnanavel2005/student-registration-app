import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import SearchBar from "./components/SearchBar";

const KEY = "students-v1";
const load = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export default function App() {
  const [students, setStudents] = useState(load);   // all registered students
  const [query, setQuery] = useState("");           // search text
  const [editing, setEditing] = useState(null);     // student being edited, or null

  // keep data after page refresh
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(students)), [students]);

  const save = (data) => {
    if (editing) setStudents(students.map((s) => (s.id === editing.id ? { ...s, ...data } : s)));
    else setStudents([{ id: Date.now(), ...data }, ...students]);
    setEditing(null);
  };

  const remove = (student) => {
    if (!window.confirm(`Delete ${student.name}?`)) return;
    setStudents(students.filter((s) => s.id !== student.id));
    if (editing?.id === student.id) setEditing(null);
  };

  const emailTaken = (email) =>
    students.some((s) => s.email.toLowerCase() === email.toLowerCase() && s.id !== editing?.id);

  const q = query.trim().toLowerCase();
  const shown = students.filter((s) => [s.name, s.email, s.course].some((v) => v.toLowerCase().includes(q)));

  return (
    <div className="app">
      <header>
        <h1>🎓 Student Registration & Management</h1>
        <p>{students.length} registered {students.length === 1 ? "student" : "students"}</p>
      </header>
      <main>
        <section className="card">
          <h2>{editing ? "Edit student" : "Register a student"}</h2>
          {/* key remounts the form when we switch between add and edit */}
          <StudentForm
            key={editing?.id ?? "new"}
            initial={editing}
            onSave={save}
            onCancel={() => setEditing(null)}
            emailTaken={emailTaken}
          />
        </section>
        <section className="card">
          <h2>Students</h2>
          <SearchBar value={query} onChange={setQuery} />
          <StudentList students={shown} total={students.length} onEdit={setEditing} onDelete={remove} />
        </section>
      </main>
    </div>
  );
}
