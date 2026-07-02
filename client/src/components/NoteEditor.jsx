import { useEffect, useState } from "react";
import "./NoteEditor.css";

function NoteEditor({ selectedNote, updateNote }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title);
      setContent(selectedNote.content);
    }
  }, [selectedNote]);

  if (!selectedNote) {
    return (
      <div className="editor">
        <h2>No Note Selected</h2>
      </div>
    );
  }

  async function saveNote() {
    try {
      await updateNote({
        ...selectedNote,
        title,
        content,
      });

      alert(" Note Saved!");
    } catch (err) {
      console.error(err);
      alert(" Failed to save note");
    }
  }

  return (
    <div className="editor">
      <input
        className="title"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title..."
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your note here..."
      />

      {/*  This works with your CSS bottom-left button */}
      <button className="save-btn" onClick={saveNote}>
        Save
      </button>
    </div>
  );
}

export default NoteEditor;
