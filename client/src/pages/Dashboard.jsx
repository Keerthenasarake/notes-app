import { useState, useEffect } from "react";
import "./Dashboard.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import NoteEditor from "../components/NoteEditor";

import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
} from "../services/notesApi";

import { askAI } from "../services/aiApi";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  // AI Chat state
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Load notes
  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await getNotes();

      setNotes(res.data);

      if (res.data.length > 0) {
        setSelectedNote(res.data[0]);
      } else {
        setSelectedNote(null);
      }
    } catch (err) {
      console.error(err);
    }
  }

  // Create note
  async function handleCreateNote() {
    try {
      const res = await createNote({
        title: "Untitled Note",
        content: "",
      });

      const newNote = res.data;

      setNotes((prev) => [newNote, ...prev]);
      setSelectedNote(newNote);
    } catch (err) {
      console.error(err);
    }
  }

  // Update note
  async function handleUpdateNote(updatedNote) {
    try {
      const res = await updateNote(updatedNote._id, {
        title: updatedNote.title,
        content: updatedNote.content,
      });

      const saved = res.data;

      const updated = notes.map((n) => (n._id === saved._id ? saved : n));

      setNotes(updated);
      setSelectedNote(saved);
    } catch (err) {
      console.error(err);
    }
  }

  // Delete note
  async function handleDeleteNote(id) {
    try {
      await deleteNote(id);

      const updated = notes.filter((n) => n._id !== id);

      setNotes(updated);

      setSelectedNote(updated.length ? updated[0] : null);
    } catch (err) {
      console.error(err);
    }
  }

  // =========================
  // 🤖 AI CHAT FUNCTION
  // =========================
  async function sendMessage() {
    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const question = input;
    setInput("");
    setLoading(true);

    try {
      const res = await askAI(question);

      const aiMessage = {
        role: "ai",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "Error getting response" },
      ]);
    }

    setLoading(false);
  }

  return (
    <div>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="dashboard-container">
        {/* Sidebar */}
        {sidebarOpen && (
          <Sidebar
            notes={notes}
            selectedNote={selectedNote}
            setSelectedNote={setSelectedNote}
            createNote={handleCreateNote}
            deleteNote={handleDeleteNote}
            updateNote={handleUpdateNote}
          />
        )}

        {/* Editor */}
        <NoteEditor selectedNote={selectedNote} updateNote={handleUpdateNote} />

        {/* ========================= */}
        {/* 🤖 AI CHAT BOX */}
        {/* ========================= */}
        <div className="ai-chat-box">
          <div className="chat-header">
            <h3>AI Assistant</h3>
          </div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={msg.role === "user" ? "user-msg" : "ai-msg"}
              >
                {msg.text}
              </div>
            ))}

            {loading && <p>Thinking...</p>}
          </div>

          <div className="chat-input">
            <input
              value={input}
              placeholder="Ask something from your notes..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />

            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
