import axios from 'axios'
import { toError } from './http'

const API_URL = 'https://wedev-api.sky.pro/api/user'

export async function signIn(userData) {
  try {
    const data = await axios.post(`${API_URL}/login`, userData, {
      headers: {
        'Content-Type': '',
      },
    })
    return data.data.user
  } catch (error) {
    throw toError(error)
  }
}

export async function signUp({ name, login, password }) {
  try {
    const data = await axios.post(
      API_URL,
      { login, name, password },
      {
        headers: {
          'Content-Type': '',
        },
      }
    )
    return data.data.user
  } catch (error) {
    throw toError(error)
  }
}