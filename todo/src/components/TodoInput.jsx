import React, { useState } from 'react'

export default function TodoInput({ onAdd }) {
  const [value, setValue] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!value.trim()) return
    let due = null
    if (date) {
      // combine date and optional time into ISO string
      due = time ? new Date(`${date}T${time}`) : new Date(`${date}T00:00`)
      if (!isNaN(due)) due = due.toISOString()
      else due = null
    }
    onAdd(value, due)
    setValue('')
    setDate('')
    setTime('')
  }

  return (
    <form className="todo-input" onSubmit={submit}>
      <input
        placeholder="Add a todo and press Enter"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <button type="submit">Add</button>
    </form>
  )
}
