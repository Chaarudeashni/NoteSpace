
import { useMemo, useState } from 'react'
import NoteCard from '../components/NoteCard'
import NoteForm from '../components/NoteForm'
import useLocalStorage from '../hooks/useLocalStorage'

function Home() {
  const [notes, setNotes] = useLocalStorage('notes', [])
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [selectedNote, setSelectedNote] = useState(null)

  const filteredNotes = useMemo(() => {
    return notes.filter((note) =>
      `${note.title} ${note.content} ${note.category}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
  }, [notes, search])

  function handleSave(note) {
    if (selectedNote) {
      setNotes((previous) =>
        previous.map((item) =>
          item.id === note.id ? note : item
        )
      )
    } else {
      setNotes((previous) => [note, ...previous])
    }

    closeForm()
  }

  function handleEdit(note) {
    setSelectedNote(note)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes((previous) =>
        previous.filter((note) => note.id !== id)
      )
    }
  }

  function closeForm() {
    setShowForm(false)
    setSelectedNote(null)
  }

  return (
    <div className="app-layout">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">N</span>
          <h2>NoteSpace</h2>
        </div>

        <p className="sidebar-label">MENU</p>

        <div className="sidebar-link active">
          All Notes
        </div>

        <div className="sidebar-info">
          <p>Your thoughts,</p>
          <p>all in one place.</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="welcome-text">YOUR PERSONAL WORKSPACE</p>
            <h1>My Notes</h1>
            <p className="subtitle">
              Capture your ideas and keep everything organized.
            </p>
          </div>

          <button
            className="primary-btn"
            onClick={() => {
              setSelectedNote(null)
              setShowForm(true)
            }}
          >
            + New Note
          </button>
        </header>

        <section className="notes-toolbar">
          <div className="search-box">
            <span>⌕</span>
            <input
              type="text"
              placeholder="Search your notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="note-count">
            {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
          </span>
        </section>

        <section className="notes-grid">
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">✎</div>

              <h2>
                {search ? 'No matching notes' : 'No notes yet'}
              </h2>

              <p>
                {search
                  ? 'Try another search keyword.'
                  : 'Create your first note and organize your thoughts.'}
              </p>

              {!search && (
                <button
                  className="primary-btn"
                  onClick={() => setShowForm(true)}
                >
                  + Create Your First Note
                </button>
              )}
            </div>
          )}
        </section>

      </main>

      {showForm && (
        <NoteForm
          selectedNote={selectedNote}
          onSave={handleSave}
          onClose={closeForm}
        />
      )}

    </div>
  )
}

export default Home
