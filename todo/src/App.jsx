import React, { useEffect, useState } from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const STORAGE_KEY = 'react-todo-items'

export default function App() {
  const [todos, setTodos] = useState([])

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) setTodos(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const addTodo = (text, dueDate) => {
    const item = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      dueDate: dueDate || null,
      subtasks: []
    }
    if (!item.text) return
    setTodos((t) => [item, ...t])
  }

  const toggleTodo = (id) => {
    setTodos((t) => t.map(x => x.id === id ? { ...x, completed: !x.completed } : x))
  }

  const deleteTodo = (id) => {
    setTodos((t) => t.filter(x => x.id !== id))
  }

  const editTodo = (id, newText, newDueDate) => {
    setTodos((t) => t.map(x => x.id === id ? { ...x, text: newText, dueDate: newDueDate } : x))
  }

  // Subtask helpers
  const addSubtask = (todoId, text) => {
    if (!text || !text.trim()) return
    setTodos((t) => t.map(todo =>
      todo.id === todoId ? { ...todo, subtasks: [{ id: Date.now(), text: text.trim(), completed: false }, ...todo.subtasks] } : todo
    ))
  }

  const toggleSubtask = (todoId, subId) => {
    setTodos((t) => t.map(todo =>
      todo.id === todoId ? { ...todo, subtasks: todo.subtasks.map(s => s.id === subId ? { ...s, completed: !s.completed } : s) } : todo
    ))
  }

  const deleteSubtask = (todoId, subId) => {
    setTodos((t) => t.map(todo =>
      todo.id === todoId ? { ...todo, subtasks: todo.subtasks.filter(s => s.id !== subId) } : todo
    ))
  }

  const editSubtask = (todoId, subId, text) => {
    setTodos((t) => t.map(todo =>
      todo.id === todoId ? { ...todo, subtasks: todo.subtasks.map(s => s.id === subId ? { ...s, text } : s) } : todo
    ))
  }

  return (
    <div className="app-container">
      <h1>Todo</h1>
      <TodoInput onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
        onAddSubtask={addSubtask}
        onToggleSubtask={toggleSubtask}
        onDeleteSubtask={deleteSubtask}
        onEditSubtask={editSubtask}
      />
    </div>
  )
}
