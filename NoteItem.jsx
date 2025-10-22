import React from 'react';
import './NoteItem.css';

const NoteItem = ({ note, onDelete, onEdit }) => {
  return (
    <div className="note-item">
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      <button onClick={() => onEdit(note)} className="edit-button">Edit</button>
      <button onClick={() => onDelete(note._id)} className="delete-button">Delete</button>
    </div>
  );
};

export default NoteItem;