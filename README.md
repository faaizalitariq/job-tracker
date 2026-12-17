# Job Tracker

A small kanban board for tracking job applications. Add a job, drag it across columns as it moves from Applied to Interview to Offer, and your board is saved in the browser.

## Features

- Add jobs with company, role, link and notes
- Drag and drop cards between Applied, Interview, Offer and Rejected
- Move cards with a dropdown too (works on touch screens)
- Search by company or role
- Data is saved in localStorage, so it survives a refresh

## Tech

React 18, Vite, plain CSS. No other libraries.

## Run it

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## How the code is organised

```text
src/
  App.jsx                  state for jobs and search, and the add/move/delete functions
  constants.js             the list of columns
  components/
    JobForm.jsx            controlled form
    Column.jsx             drop target that lists its jobs
    JobCard.jsx            draggable card
  hooks/
    useLocalStorage.js     useState that saves itself
  index.css                all styles
```

## Ideas to extend it

- Edit a job after adding it
- Move the data to a FastAPI + PostgreSQL backend with login
- Add a filter by date, plus a small chart of how many jobs are in each stage
