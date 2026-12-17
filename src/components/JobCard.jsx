import { STATUSES } from "../constants";

export default function JobCard({ job, onMove, onDelete }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("text/plain", job.id);
  };

  return (
    <article className="card" draggable onDragStart={handleDragStart}>
      <h3>{job.company}</h3>
      <p className="role">{job.role}</p>
      {job.notes && <p className="notes">{job.notes}</p>}

      <div className="card-footer">
        <span className="date">{job.date}</span>
        {job.link && (
          <a href={job.link} target="_blank" rel="noreferrer">
            Open posting
          </a>
        )}
      </div>

      <div className="card-actions">
        <select
          value={job.status}
          onChange={(e) => onMove(job.id, e.target.value)}
          aria-label={`Move ${job.company} to another column`}
        >
          {STATUSES.map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
        <button className="delete" onClick={() => onDelete(job.id)}>
          Delete
        </button>
      </div>
    </article>
  );
}
