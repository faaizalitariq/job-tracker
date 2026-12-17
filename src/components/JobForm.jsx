import { useState } from "react";

const emptyForm = { company: "", role: "", link: "", notes: "" };

export default function JobForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm(emptyForm);
  };

  return (
    <form className="job-form" onSubmit={handleSubmit}>
      <input
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        required
      />
      <input
        name="role"
        placeholder="Role"
        value={form.role}
        onChange={handleChange}
        required
      />
      <input
        name="link"
        type="url"
        placeholder="Job link (optional)"
        value={form.link}
        onChange={handleChange}
      />
      <input
        name="notes"
        placeholder="Notes (optional)"
        value={form.notes}
        onChange={handleChange}
      />
      <button type="submit">Add job</button>
    </form>
  );
}
