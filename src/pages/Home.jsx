import React, { useState, useEffect } from "react";
import NotesForm from "./Notes";
import axios from "axios";
import "./Home.css";
import { FiSearch, FiStar, FiFolder, FiFileText } from "react-icons/fi";

const Home = () => {
  const [notes, setNotes] = useState([]);

  // fetch notes from backend
  const fetchNotes = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/note/get/" + "68ab6c09420a2c43b6604dc3"
      );
      if (res.data.success) {
        setNotes(res.data.notes);
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error.message);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        "http://localhost:5000/api/note/delete/" + id
      );
      if (res.data.success) {
        fetchNotes();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Notes</h2>
        <ul className="sidebar-menu">
          <li><FiFileText /> All notes</li>
          <li><FiStar /> Favorites</li>
          <li><FiFolder /> Archived</li>
        </ul>
      </aside>

      {/* Main content */}
      <main className="main-content">
        <h1 className="app-title">NOTES APP</h1>

        {/* Search Bar */}
        <div className="search-bar">
          <FiSearch className="search-icon" />
          <input type="text" placeholder="Search notes..." />
        </div>

        {/* Form */}
        <NotesForm fetchNotes={fetchNotes} />

        {/* Notes Grid */}
        <div className="notes-grid">
          {notes.length > 0 ? (
            notes.map((note, index) => (
              <div
                className={`note-card color-${index % 4}`}
                key={note._id}
              >
                <h3>{note.title}</h3>
                <p>{note.description}</p>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(note._id)}
                >
                  🗑 Delete
                </button>
              </div>
            ))
          ) : (
            <p className="empty-msg">No notes yet</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default Home;