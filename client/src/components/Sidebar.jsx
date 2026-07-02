import "./Sidebar.css";
import { useState } from "react";
import { FiMoreVertical } from "react-icons/fi";

function Sidebar({ notes, setNotes, selectedNote, setSelectedNote }) {
  const [menuOpen, setMenuOpen] = useState(null);
  const [search, setSearch] = useState("");

  function createNote() {
    const newNote = {
      id: Date.now(),
      title: "Untitled Note",
      content: "",
    };

    const updated = [newNote, ...notes];

    setNotes(updated);
    setSelectedNote(newNote);
  }

  function deleteNote(id) {
    const updated = notes.filter((note) => note.id !== id);

    setNotes(updated);

    if (updated.length > 0) {
      setSelectedNote(updated[0]);
    } else {
      setSelectedNote(null);
    }

    setMenuOpen(null);
  }

  function renameNote(id) {
    const newTitle = prompt("Enter new title");

    if (!newTitle || newTitle.trim() === "") return;

    const updated = notes.map((note) =>
      note.id === id ? { ...note, title: newTitle } : note,
    );

    setNotes(updated);

    const updatedSelected = updated.find((note) => note.id === id);

    if (updatedSelected) {
      setSelectedNote(updatedSelected);
    }
  }

  return (
    <div className="sidebar">
      <button className="new-note" onClick={createNote}>
        + New Note
      </button>

      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {notes
        .filter((note) =>
          note.title.toLowerCase().includes(search.toLowerCase()),
        )
        .map((note) => (
          <div
            key={note.id}
            className={`note ${
              selectedNote?.id === note.id ? "active-note" : ""
            }`}
          >
            <span className="note-title" onClick={() => setSelectedNote(note)}>
              📄 {note.title}
            </span>

            <div className="menu">
              <FiMoreVertical
                className="menu-icon"
                onClick={() =>
                  setMenuOpen(menuOpen === note.id ? null : note.id)
                }
              />

              {menuOpen === note.id && (
                <div className="dropdown">
                  <div
                    onClick={() => {
                      setMenuOpen(null);

                      setTimeout(() => {
                        renameNote(note.id);
                      }, 0);
                    }}
                  >
                    ✏ Rename
                  </div>

                  <div onClick={() => deleteNote(note.id)}>🗑 Delete</div>
                </div>
              )}
            </div>
          </div>
        ))}

      {notes.filter((note) =>
        note.title.toLowerCase().includes(search.toLowerCase()),
      ).length === 0 && (
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#777",
          }}
        >
          No notes found.
        </p>
      )}
    </div>
  );
}

export default Sidebar;
