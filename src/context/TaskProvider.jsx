import { useCallback, useEffect, useState } from 'react'
import { TaskContext } from './TaskContext'
import { useAuth } from './useAuth'
import {
  fetchTasks as apiFetchTasks,
  postTask as apiPostTask,
  editTask as apiEditTask,
  deleteTask as apiDeleteTask,
} from '../services/api'

export function TaskProvider({ children }) {
  const { user } = useAuth()
  const [tasks, setTasks] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const token = user?.token

  const getTasks = useCallback(async () => {
    try {
      setIsLoading(true)
      setError('')
      const data = await apiFetchTasks({ token })
      if (data) setTasks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [token])

  useEffect(() => {
    const run = async () => {
      if (token) {
        await getTasks()
      } else {
        setTasks([])
        setIsLoading(false)
      }
    }
    run()
  }, [token, getTasks])

  const postTask = async (task) => {
    const data = await apiPostTask({ token, task })
    if (data) setTasks(data)
  }

  const editTask = async (id, task) => {
    const data = await apiEditTask({ token, id, task })
    if (data) setTasks(data)
  }

  const deleteTask = async (id) => {
    const data = await apiDeleteTask({ token, id })
    if (data) setTasks(data)
  }

  return (
    <TaskContext.Provider
      value={{ tasks, setTasks, isLoading, error, getTasks, postTask, editTask, deleteTask }}
    >
      {children}
    </TaskContext.Provider>
  )
}