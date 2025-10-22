import React, { useState, useEffect } from 'react';
import API from './api';
import NoteItem from './components/NoteItem';
import NoteForm from './components/NoteForm';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await API.get('/notes');
      setNotes(response.data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleAddOrUpdateNote = async (noteData) => {
    try {
      if (noteData._id) {
        await API.put(`/notes/${noteData._id}`, noteData);
        setCurrentNote(null);
      } else {
        await API.post('/notes', noteData);
      }
      fetchNotes();
    } catch (error) {
      console.error('Error saving note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await API.delete(`/notes/${id}`);
      fetchNotes();
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  };

  const handleEditNote = (note) => {
    setCurrentNote(note);
  };

  const handleCancelEdit = () => {
    setCurrentNote(null);
  };

  return (
    <div className="app-container">
      <h1>Notes App</h1>
      <NoteForm
        currentNote={currentNote}
        onSubmit={handleAddOrUpdateNote}
        onCancel={handleCancelEdit}
      />
      <div className="notes-list">
        {notes.length === 0 ? (
          <p>No notes yet. Add one above!</p>
        ) : (
          notes.map((note) => (
            <NoteItem
              key={note._id}
              note={note}
              onDelete={handleDeleteNote}
              onEdit={handleEditNote}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;