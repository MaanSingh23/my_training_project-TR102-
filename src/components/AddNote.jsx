// AddNote.jsx
import React, { useState } from "react";

function AddNote() {
  const [note, setNote] = useState({
    title: "",
    description: "",
  });

  // Handle input change
  const handleChange = (e) => {
    setNote({
      ...note,
      [e.target.name]: e.target.value,
    });
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();


    try {
      const res = await fetch("http://localhost:5000/api/notes/addnote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "auth-token": localStorage.getItem("token"), // token from login
        },
        body: JSON.stringify(note),
      });

      const data = await res.json();
      console.log("Note Added:", data);
      alert("Note added successfully!");

      // Reset form
      setNote({ title: "", description: "" });
    } catch (error) {
      console.error("Error adding note:", error);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-6 w-96"
      >
        <h2 className="text-xl font-bold mb-4 text-center">Add a Note</h2>

        {/* Title */}
        <input
          type="text"
          name="title"
          value={note.title}
          onChange={handleChange}
          placeholder="Enter title"
          required
          className="w-full p-2 mb-3 border rounded-lg"
        />

        {/* Description */}
        <textarea
          name="description"
          value={note.description}
          onChange={handleChange}
          placeholder="Enter description"
          required
          className="w-full p-2 mb-3 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600"
        >
          Add Note
        </button>
      </form>
    </div>
  );
}

export default AddNote;