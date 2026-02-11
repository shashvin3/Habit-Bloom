import React, { useState, useEffect } from "react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

const NotesContainer = ({ notes, setNotes, user  }) => {

  const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id);

  // Function to save to Cloud
  const saveToCloud = async (updatedNotes) => {
    if (user) {
      const userDocRef = doc(db, "users", user.uid);
      await setDoc(userDocRef, { notes: updatedNotes }, { merge: true });
    }
  };
    // Find the currently selected note
  const activeNote = notes.find((n) => n.id === activeNoteId) || notes[0];

  // --- ACTIONS ---

  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: "New Journal",
      content: "",
      date: new Date().toLocaleDateString(),
    };
    const updated = [newNote, ...notes];
    setNotes(updated);
    setActiveNoteId(newNote.id);
    saveToCloud(updated); // Save!
  };

  const updateNote = (field, value) => {
    const updated = notes.map(n => 
      n.id === activeNoteId ? { ...n, [field]: value } : n
    );
    setNotes(updated);
    saveToCloud(updated); // Save!
  };

  const deleteNote = (id, e) => {
    e.stopPropagation(); // Prevent switching to the note we are deleting
    const filtered = notes.filter(n => n.id !== id);
    setNotes(filtered);
    if (activeNoteId === id) {
      setActiveNoteId(filtered[0]?.id);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 h-[600px]">
      
      {/* LEFT SIDE: NOTE LIST */}
      <div className="w-full lg:w-80 flex flex-col gap-4">
        <button 
          onClick={addNote}
          className="w-full bg-[#8cc63f] text-white font-black py-4 rounded-[25px] shadow-sm hover:scale-105 transition-transform text-lg"
        >
          + Add New Note
        </button>

        <div className="flex-grow overflow-y-auto flex flex-col gap-3 pr-2 custom-scrollbar">
          {notes.map((note) => (
            <div 
              key={note.id}
              onClick={() => setActiveNoteId(note.id)}
              className={`p-5 rounded-[25px] cursor-pointer border-2 transition-all relative group ${
                activeNoteId === note.id 
                ? "bg-white border-[#8cc63f] shadow-md" 
                : "bg-white/50 border-transparent hover:bg-white"
              }`}
            >
              <h4 className="font-black text-gray-800 truncate pr-6">{note.title || "Untitled"}</h4>
              <p className="text-xs text-gray-400 font-bold mt-1">{note.date}</p>
              
              <button 
                onClick={(e) => deleteNote(note.id, e)}
                className="absolute top-4 right-4 text-gray-300 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE: THE EDITOR */}
      <div className="flex-grow bg-white/70 backdrop-blur-md rounded-[40px] border border-white p-8 flex flex-col gap-6 shadow-sm">
        {activeNote ? (
          <>
            <input 
              type="text"
              value={activeNote.title}
              onChange={(e) => updateNote("title", e.target.value)}
              className="bg-transparent text-3xl font-black text-gray-800 outline-none border-b-2 border-transparent focus:border-[#fde2e9] pb-2"
              placeholder="Note Title..."
            />
            
            <textarea 
              value={activeNote.content}
              onChange={(e) => updateNote("content", e.target.value)}
              className="flex-grow bg-transparent text-gray-600 font-medium text-lg outline-none resize-none leading-relaxed"
              placeholder="Write your thoughts here..."
            />

            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <span className="text-[#f7a4b8] font-bold text-sm">Auto-saving to Bloom Cloud...</span>
              <button 
                className="bg-[#8cc63f] text-white px-8 py-3 rounded-full font-black shadow-lg hover:shadow-[#8cc63f]/20 transition-all"
                onClick={() => alert("Notes are saved locally!")}
              >
                Save Changes
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 font-bold">
            <img src="/HeaderFlower.png" className="w-20 h-20 opacity-20 mb-4" alt="flower" />
            <p>Select a note or create a new one to start blooming!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesContainer;