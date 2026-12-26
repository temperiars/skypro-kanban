import axios from 'axios'
import { authHeaders, toError } from './http'

const API_URL = 'https://wedev-api.sky.pro/api/kanban'

export async function fetchTasks({ token }) {
  try {
    const data = await axios.get(API_URL, {
      headers: authHeaders(token),
    })
    return data.data.tasks
  } catch (error) {
    throw toError(error)
  }
}

export async function fetchTask({ token, id }) {
  try {
    const data = await axios.get(`${API_URL}/${id}`, {
      headers: authHeaders(token),
    })
    return data.data.task
  } catch (error) {
    throw toError(error)
  }
}

export async function postTask({ token, task }) {
  try {
    const data = await axios.post(API_URL, task, {
      headers: {
        ...authHeaders(token),
        'Content-Type': '',
      },
    })
    return data.data.tasks
  } catch (error) {
    throw toError(error)
  }
}

export async function editTask({ token, id, task }) {
  try {
    const data = await axios.put(`${API_URL}/${id}`, task, {
      headers: {
        ...authHeaders(token),
        'Content-Type': '',
      },
    })
    return data.data.tasks
  } catch (error) {
    throw toError(error)
  }
}

export async function deleteTask({ token, id }) {
  try {
    const data = await axios.delete(`${API_URL}/${id}`, {
      headers: authHeaders(token),
    })
    return data.data.tasks
  } catch (error) {
    throw toError(error)
  }
}