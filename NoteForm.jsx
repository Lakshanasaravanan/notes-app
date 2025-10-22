import React, { useState, useEffect } from 'react';
import './NoteForm.css';

const NoteForm = ({ currentNote, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    if (currentNote) {
      setTitle(currentNote.title);
      setContent(currentNote.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [currentNote]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...currentNote, title, content });
    setTitle('');
    setContent('');
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <h2>{currentNote ? 'Edit Note' : 'Add New Note'}</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
      <button type="submit">{currentNote ? 'Update Note' : 'Add Note'}</button>
      {currentNote && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
};

export default NoteForm;