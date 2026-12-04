import { useState } from "react";
import API from "../api/axios";
import { CATEGORIES } from "../constants";

const ComplaintForm = ({ onCreated }) => {
  const [form, setForm] = useState({ title: "", category: "", description: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const { data } = await API.post("/complaints", form);
      onCreated(data); // tell the parent about the new complaint
      setForm({ title: "", category: "", description: "" });
      setSuccess("Complaint submitted successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <label>Title</label>
            <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="e.g. No water in the morning"
        maxLength={100}
        required
      />
      
      <label>Category</label>
      <select name="category" value={form.category} onChange={handleChange} required>
        <option value="" disabled>
          Select a category
        </option>
        {CATEGORIES.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Describe the problem in detail (at least 10 characters)"
        minLength={10}
        maxLength={1000}
        required
      />
      <small className="char-count">{form.description.length}/1000</small>
      
      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Complaint"}
      </button>
    </form>
  );
};

export default ComplaintForm;