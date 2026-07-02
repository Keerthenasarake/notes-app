import { useState } from "react";
import "./Dashboard.css";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import NoteEditor from "../components/NoteEditor";

function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const [notes, setNotes] = useState([
    {
      id: 1,
      title: "CN Notes",
      content: "Computer Networks",
    },
    {
      id: 2,
      title: "React Notes",
      content: "React Components",
    },
    {
      id: 3,
      title: "DBMS Notes",
      content: "Normalization",
    },
  ]);

  const [selectedNote, setSelectedNote] = useState(notes[0]);

  return (
    <div>
      <Navbar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="dashboard-container">
        {sidebarOpen && (
          <Sidebar
            notes={notes}
            setNotes={setNotes}
            selectedNote={selectedNote}
            setSelectedNote={setSelectedNote}
          />
        )}

        <NoteEditor
          selectedNote={selectedNote}
          setSelectedNote={setSelectedNote}
          notes={notes}
          setNotes={setNotes}
        />
      </div>
    </div>
  );
}

export default Dashboard;
