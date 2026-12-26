
import { useEffect, useState } from 'react'

function NoteForm({ selectedNote, onSave, onClose }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [category, setCategory] = useState('Personal')

  useEffect(() => {
    if (selectedNote) {
      setTitle(selectedNote.title)
      setContent(selectedNote.content)
      setCategory(selectedNote.category)
    } else {
      setTitle('')
      setContent('')
      setCategory('Personal')
    }
  }, [selectedNote])

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !content.trim()) return

    const note = {
      id: selectedNote ? selectedNote.id : Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      date: selectedNote
        ? selectedNote.date
        : new Date().toLocaleDateString()
    }

    onSave(note)
  }

  return (
    <div className="modal-overlay">
      <form className="note-form" onSubmit={handleSubmit}>

        <div className="form-heading">
          <h2>{selectedNote ? 'Edit Note' : 'Create Note'}</h2>

          <button type="button" onClick={onClose}>
            ×
          </button>
        </div>

        <label>Title</label>
        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Personal</option>
          <option>College</option>
          <option>Work</option>
          <option>Ideas</option>
        </select>

        <label>Content</label>
        <textarea
          placeholder="Write your note..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows="6"
          required
        />

        <button type="submit" className="primary-btn">
          {selectedNote ? 'Update Note' : 'Save Note'}
        </button>

      </form>
    </div>
  )
}

export default NoteForm
