import "./Sidebar.css";
import { useState } from "react";
import { FiMoreVertical } from "react-icons/fi";

function Sidebar({
  notes,
  selectedNote,
  setSelectedNote,
  createNote,
  deleteNote,
  updateNote,
}) {
  const [menuOpen, setMenuOpen] = useState(null);
  const [search, setSearch] = useState("");

  async function renameNote(note) {
    const newTitle = prompt("Enter new title");

    if (!newTitle || newTitle.trim() === "") return;

    await updateNote({
      ...note,
      title: newTitle,
    });

    setMenuOpen(null);
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()),
  );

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

      {filteredNotes.map((note) => (
        <div
          key={note._id}
          className={`note ${
            selectedNote?._id === note._id ? "active-note" : ""
          }`}
        >
          <span className="note-title" onClick={() => setSelectedNote(note)}>
            📄 {note.title}
          </span>

          <div className="menu">
            <FiMoreVertical
              className="menu-icon"
              onClick={() =>
                setMenuOpen(menuOpen === note._id ? null : note._id)
              }
            />

            {menuOpen === note._id && (
              <div className="dropdown">
                <div
                  onClick={() => {
                    renameNote(note);
                  }}
                >
                  ✏ Rename
                </div>

                <div
                  onClick={() => {
                    deleteNote(note._id);
                    setMenuOpen(null);
                  }}
                >
                  🗑 Delete
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      {filteredNotes.length === 0 && (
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
