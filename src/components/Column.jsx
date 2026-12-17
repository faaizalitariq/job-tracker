import { useState } from "react";
import JobCard from "./JobCard";

export default function Column({ status, jobs, onMove, onDelete }) {
  const [isOver, setIsOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsOver(true);
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setIsOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsOver(false);
    onMove(e.dataTransfer.getData("text/plain"), status);
  };

  return (
    <section
      className={`column column-${status.toLowerCase()} ${isOver ? "is-over" : ""}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <h2>
        {status} <span className="count">{jobs.length}</span>
      </h2>

      {jobs.length === 0 && <p className="empty">Drop a job here</p>}

      {jobs.map((job) => (
        <JobCard key={job.id} job={job} onMove={onMove} onDelete={onDelete} />
      ))}
    </section>
  );
}
