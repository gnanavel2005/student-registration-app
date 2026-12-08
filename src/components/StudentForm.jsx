import { useState } from "react";

const COURSES = ["Computer Science", "Data Science", "Information Technology", "Electronics", "Commerce", "Mathematics"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const EMPTY = { name: "", email: "", phone: "", course: "", year: "" };

function validate(v, emailTaken) {
  const e = {};
  if (!v.name.trim()) e.name = "Name is required";
  else if (!/^[A-Za-z][A-Za-z .]{2,}$/.test(v.name.trim())) e.name = "Use at least 3 characters: letters, spaces and dots only";
  if (!v.email.trim()) e.email = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = "Enter a valid email address";
  else if (emailTaken(v.email.trim())) e.email = "This email is already registered";
  if (!v.phone) e.phone = "Phone number is required";
  else if (!/^[6-9]\d{9}$/.test(v.phone)) e.phone = "Enter a valid 10-digit mobile number";
  if (!v.course) e.course = "Select a course";
  if (!v.year) e.year = "Select the year of study";
  return e;
}

function Field({ label, error, children }) {
  return (
    <label className="field">
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

export default function StudentForm({ initial, onSave, onCancel, emailTaken }) {
  const [values, setValues] = useState(initial || EMPTY);
  const [touched, setTouched] = useState({});
  const errors = validate(values, emailTaken);
  const editing = Boolean(initial);

  const change = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value });
  };
  const blur = (e) => setTouched({ ...touched, [e.target.name]: true });
  const show = (n) => touched[n] && errors[n];
  const input = (n) => ({ name: n, value: values[n], onChange: change, onBlur: blur, "aria-invalid": Boolean(show(n)) });

  const submit = (e) => {
    e.preventDefault();
    if (Object.keys(errors).length) {
      setTouched({ name: true, email: true, phone: true, course: true, year: true });
      return;
    }
    onSave({ ...values, name: values.name.trim(), email: values.email.trim() });
    if (!editing) { setValues(EMPTY); setTouched({}); }
  };

  return (
    <form onSubmit={submit} noValidate>
      <Field label="Full name" error={show("name")}><input {...input("name")} placeholder="e.g. Gnanavel L" /></Field>
      <Field label="Email" error={show("email")}><input {...input("email")} type="email" placeholder="name@example.com" /></Field>
      <Field label="Phone" error={show("phone")}><input {...input("phone")} inputMode="tel" placeholder="10-digit mobile number" /></Field>
      <div className="row">
        <Field label="Course" error={show("course")}>
          <select {...input("course")}>
            <option value="">Select</option>
            {COURSES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Year" error={show("year")}>
          <select {...input("year")}>
            <option value="">Select</option>
            {YEARS.map((y) => <option key={y}>{y}</option>)}
          </select>
        </Field>
      </div>
      <div className="buttons">
        <button type="submit" className="primary">{editing ? "Update student" : "Register student"}</button>
        {editing && <button type="button" className="ghost" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
