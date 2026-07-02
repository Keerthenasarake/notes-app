import "./NoteEditor.css";

function NoteEditor({ selectedNote, setSelectedNote, notes, setNotes }) {
  if (!selectedNote) {
    return (
      <div className="editor">
        <h2>No Note Selected</h2>
      </div>
    );
  }

  function updateTitle(e) {
    const value = e.target.value;

    const updatedNotes = notes.map((note) =>
      note.id === selectedNote.id ? { ...note, title: value } : note,
    );

    setNotes(updatedNotes);

    const updatedSelected = updatedNotes.find(
      (note) => note.id === selectedNote.id,
    );

    setSelectedNote(updatedSelected);
  }

  function updateContent(e) {
    const value = e.target.value;

    const updatedNotes = notes.map((note) =>
      note.id === selectedNote.id ? { ...note, content: value } : note,
    );

    setNotes(updatedNotes);

    const updatedSelected = updatedNotes.find(
      (note) => note.id === selectedNote.id,
    );

    setSelectedNote(updatedSelected);
  }

  function saveNote() {
    alert("Note Saved!");
  }

  return (
    <div className="editor">
      <input
        className="title"
        type="text"
        value={selectedNote.title}
        onChange={updateTitle}
      />

      <textarea value={selectedNote.content} onChange={updateContent} />

      <button onClick={saveNote}>Save</button>
    </div>
  );
}

export default NoteEditor;
