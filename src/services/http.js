export const authHeaders = (token) => ({
  Authorization: 'Bearer ' + token,
})

export function toError(error) {
  return new Error(
    error.response?.data?.error || error.message,
    { cause: error }
  )
}