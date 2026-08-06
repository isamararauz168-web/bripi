// Bripi To-Do — almacenamiento en localStorage
(() => {
  const STORAGE_KEY = 'bripi_todos_v1'

  // DOM
  const input = document.getElementById('new-todo')
  const addBtn = document.getElementById('add-btn')
  const listEl = document.getElementById('todo-list')
  const countsEl = document.getElementById('counts')
  const clearCompletedBtn = document.getElementById('clear-completed')
  const clearAllBtn = document.getElementById('clear-all')

  // Estado
  let todos = []

  // Utilidades
  const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  const load = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      todos = raw ? JSON.parse(raw) : []
    } catch (e) {
      console.error('No se pudo leer localStorage', e)
      todos = []
    }
  }

  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8)

  // Render
  function render() {
    listEl.innerHTML = ''
    if (todos.length === 0) {
      const empty = document.createElement('div')
      empty.className = 'small'
      empty.textContent = 'No hay tareas — añade una arriba'
      listEl.appendChild(empty)
    } else {
      todos.forEach(todo => {
        const li = document.createElement('li')
        li.className = 'todo-item' + (todo.done ? ' completed' : '')
        li.setAttribute('data-id', todo.id)

        // checkbox
        const cb = document.createElement('input')
        cb.type = 'checkbox'
        cb.checked = !!todo.done
        cb.addEventListener('change', () => toggleDone(todo.id))
        cb.setAttribute('aria-label', 'Marcar completada')

        // text
        const text = document.createElement('div')
        text.className = 'text'
        text.textContent = todo.text

        // actions
        const editBtn = document.createElement('button')
        editBtn.className = 'btn'
        editBtn.title = 'Editar'
        editBtn.innerHTML = '✏️'
        editBtn.addEventListener('click', () => editTodo(todo.id))

        const delBtn = document.createElement('button')
        delBtn.className = 'btn'
        delBtn.title = 'Eliminar'
        delBtn.innerHTML = '🗑️'
        delBtn.addEventListener('click', () => deleteTodo(todo.id))

        li.appendChild(cb)
        li.appendChild(text)
        li.appendChild(editBtn)
        li.appendChild(delBtn)

        listEl.appendChild(li)
      })
    }

    const total = todos.length
    const done = todos.filter(t => t.done).length
    countsEl.textContent = `${total} tarea(s) — ${done} completada(s)`
  }

  // Actions
  function addTodo(text) {
    const value = String(text || '').trim()
    if (!value) return
    todos.unshift({ id: uid(), text: value, done: false, createdAt: Date.now() })
    save()
    render()
  }

  function toggleDone(id) {
    todos = todos.map(t => t.id === id ? { ...t, done: !t.done } : t)
    save()
    render()
  }

  function deleteTodo(id) {
    if (!confirm('¿Eliminar esta tarea?')) return
    todos = todos.filter(t => t.id !== id)
    save()
    render()
  }

  function editTodo(id) {
    const todo = todos.find(t => t.id === id)
    if (!todo) return
    const updated = prompt('Editar tarea', todo.text)
    if (updated === null) return // cancel
    const text = String(updated).trim()
    if (text === '') {
      alert('El texto no puede estar vacío')
      return
    }
    todos = todos.map(t => t.id === id ? { ...t, text } : t)
    save()
    render()
  }

  function clearCompleted() {
    if (!confirm('¿Borrar todas las tareas completadas?')) return
    todos = todos.filter(t => !t.done)
    save()
    render()
  }

  function clearAll() {
    if (!confirm('¿Borrar todas las tareas?')) return
    todos = []
    save()
    render()
  }

  // Eventos UI
  addBtn.addEventListener('click', () => {
    addTodo(input.value)
    input.value = ''
    input.focus()
  })

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      addTodo(input.value)
      input.value = ''
    }
  })

  clearCompletedBtn.addEventListener('click', clearCompleted)
  clearAllBtn.addEventListener('click', clearAll)

  // Inicialización
  function init() {
    load()
    render()
  }

  // Exponer para depuración (opcional)
  window.bripiTodos = {
    get: () => todos,
    clearStorage: () => { localStorage.removeItem(STORAGE_KEY); todos = []; render() }
  }

  document.addEventListener('DOMContentLoaded', init)
})()
