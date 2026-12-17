import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import { STATUSES } from "./constants";
import JobForm from "./components/JobForm";
import Column from "./components/Column";

export default function App() {
  const [jobs, setJobs] = useLocalStorage("jobs", []);
  const [search, setSearch] = useState("");

  const addJob = (job) => {
    const newJob = {
      ...job,
      id: crypto.randomUUID(),
      status: "Applied",
      date: new Date().toLocaleDateString(),
    };
    setJobs([...jobs, newJob]);
  };

  const moveJob = (id, status) => {
    setJobs(jobs.map((job) => (job.id === id ? { ...job, status } : job)));
  };

  const deleteJob = (id) => {
    setJobs(jobs.filter((job) => job.id !== id));
  };

  const visibleJobs = jobs.filter((job) =>
    `${job.company} ${job.role}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="app">
      <header className="app-header">
        <h1>Job Tracker</h1>
        <input
          type="search"
          placeholder="Search company or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </header>

      <JobForm onAdd={addJob} />

      <div className="board">
        {STATUSES.map((status) => (
          <Column
            key={status}
            status={status}
            jobs={visibleJobs.filter((job) => job.status === status)}
            onMove={moveJob}
            onDelete={deleteJob}
          />
        ))}
      </div>
    </main>
  );
}
