import { useState } from "react";
import "./Notes.css";
import axios from 'axios'

export default function NotesForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;
try {
  const res = await axios.post("http://localhost:5000/api/note/add", { title, description,userId:'68ab6c09420a2c43b6604dc3' });
  if(!res.data.success){
    alert("Error",res.data.message)
    return
  }
  alert(res.data.message)
} catch (error) {
    alert(error.message)
}
   
    setTitle("");
    setDescription("");
  };

  if (!showForm) {
    return (
      <div className="form-container">
        <button className="open-btn" onClick={() => setShowForm(true)}>
          + Add Note
        </button>
      </div>
    );
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-header">
          <h2 className="form-title">Add a Note</h2>
          <button
            type="button"
            className="close-btn"
            onClick={() => setShowForm(false)}
          >
            ✖
          </button>
        </div>

        {/* Title */}
        <div className="form-group">
          <label className="form-label">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title"
            className="form-input"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label className="form-label">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Write your note..."
            rows="4"
            className="form-textarea"
          />
        </div>

        {/* Button */}
        <button type="submit" className="form-button">
          Save Note
        </button>
      </form>
    </div>
  );
}
