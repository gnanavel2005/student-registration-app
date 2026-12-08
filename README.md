# Student Registration & Management App
**Live demo:** https://student-registration-app-smoky.vercel.app

A React app to register students and manage their details. Built with React 18 and Vite.

## Features
- Registration form with validation (name, email, 10-digit phone, course, year, duplicate email check)
- Student table with live search by name, email or course
- Edit and delete students
- Data saved in the browser (localStorage), so it survives a refresh
- Responsive layout: table turns into cards on mobile

## Concepts used
Components, props, state (`useState`), side effects (`useEffect`), controlled inputs, conditional rendering, lifting state up.

## Project structure
```
src/
  App.jsx                    state + add / edit / delete / search logic
  components/
    StudentForm.jsx          controlled form + validation
    StudentList.jsx          table with Edit / Delete
    SearchBar.jsx            search input
  index.css                  styles + responsive rules
```

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy
Push to GitHub, then import the repo on Vercel (build command `npm run build`, output folder `dist`).
