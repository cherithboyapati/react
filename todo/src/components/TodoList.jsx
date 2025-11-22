import React, { useState } from 'react'

function formatDue(due) {
  if (!due) return null
  try {
    const d = new Date(due)
    return isNaN(d) ? null : d.toLocaleString()
  } catch (e) {
    return null
  }
}

function Subtask({ todoId, s, onToggleSubtask, onDeleteSubtask, onEditSubtask }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(s.text)

  const save = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    onEditSubtask(todoId, s.id, trimmed)
    setEditing(false)
  }

  return (
    <li className={`subtask ${s.completed ? 'done' : ''}`}>
      <input type="checkbox" checked={s.completed} onChange={() => onToggleSubtask(todoId, s.id)} />
      {editing ? (
        <>
          <input className="edit-input" value={value} onChange={(e) => setValue(e.target.value)} />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setValue(s.text) }}>Cancel</button>
        </>
      ) : (
        <>
          <span className="text">{s.text}</span>
          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>
            <button onClick={() => onDeleteSubtask(todoId, s.id)}>Delete</button>
          </div>
        </>
      )}
    </li>
  )
}

function TodoItem({ item, onToggle, onDelete, onEdit, onAddSubtask, onToggleSubtask, onDeleteSubtask, onEditSubtask }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(item.text)
  const [date, setDate] = useState(item.dueDate ? new Date(item.dueDate).toISOString().slice(0,10) : '')
  const [time, setTime] = useState(item.dueDate ? new Date(item.dueDate).toISOString().slice(11,16) : '')
  const [subValue, setSubValue] = useState('')

  const save = () => {
    const trimmed = value.trim()
    if (!trimmed) return
    let due = null
    if (date) {
      const d = time ? new Date(`${date}T${time}`) : new Date(`${date}T00:00`)
      if (!isNaN(d)) due = d.toISOString()
    }
    onEdit(item.id, trimmed, due)
    setEditing(false)
  }

  const addSub = (e) => {
    e.preventDefault()
    if (!subValue.trim()) return
    onAddSubtask(item.id, subValue)
    setSubValue('')
  }

  return (
    <li className={`todo-item ${item.completed ? 'done' : ''}`}>
      <div className="main">
        <input type="checkbox" checked={item.completed} onChange={() => onToggle(item.id)} />
        <div className="content">
          {editing ? (
            <div className="edit-row">
              <input className="edit-input" value={value} onChange={(e) => setValue(e.target.value)} />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
              <div className="edit-actions">
                <button onClick={save}>Save</button>
                <button onClick={() => { setEditing(false); setValue(item.text) }}>Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <div className="title-row">
                <span className="text" onDoubleClick={() => setEditing(true)}>{item.text}</span>
                {item.dueDate && <span className="due">Due: {formatDue(item.dueDate)}</span>}
              </div>
              <div className="actions">
                <button onClick={() => setEditing(true)}>Edit</button>
                <button onClick={() => onDelete(item.id)}>Delete</button>
              </div>
            </>
          )}
          <div className="subtasks">
            <form onSubmit={addSub} className="subtask-input">
              <input placeholder="Add subtask" value={subValue} onChange={(e) => setSubValue(e.target.value)} />
              <button type="submit">Add</button>
            </form>
            {item.subtasks && item.subtasks.length > 0 && (
              <ul className="subtask-list">
                {item.subtasks.map(s => (
                  <Subtask key={s.id} todoId={item.id} s={s} onToggleSubtask={onToggleSubtask} onDeleteSubtask={onDeleteSubtask} onEditSubtask={onEditSubtask} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function TodoList({ todos, onToggle, onDelete, onEdit, onAddSubtask, onToggleSubtask, onDeleteSubtask, onEditSubtask }) {
  if (!todos || todos.length === 0) return <p className="empty">No todos yet — add one above.</p>

  return (
    <ul className="todo-list">
      {todos.map((t) => (
        <TodoItem key={t.id} item={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} onAddSubtask={onAddSubtask} onToggleSubtask={onToggleSubtask} onDeleteSubtask={onDeleteSubtask} onEditSubtask={onEditSubtask} />
      ))}
    </ul>
  )
}
