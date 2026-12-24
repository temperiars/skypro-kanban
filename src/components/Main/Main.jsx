import { useEffect, useState } from 'react'
import Column from '../Column/Column'
import Container from '../Container/Container'
import { fetchTasks } from '../../services/api'
import { SMain, SMainBlock, SMainContent, SLoading } from './Main.styled'

const statuses = ['Без статуса', 'Нужно сделать', 'В работе', 'Тестирование', 'Готово']

function Main() {
  const [isLoading, setIsLoading] = useState(true)
  const [tasks, setTasks] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')
    const token = userInfo?.token

    fetchTasks({ token })
      .then((data) => {
        if (data) setTasks(data)
      })
      .catch((err) => setError(err.message))
      .finally(() => setIsLoading(false))
  }, [])

  if (isLoading) return <SLoading>Данные загружаются</SLoading>
  if (error) return <SLoading>Ошибка: {error}</SLoading>

  return (
    <SMain>
      <Container>
        <SMainBlock>
          <SMainContent>
            {statuses.map((status) => (
              <Column
                key={status}
                title={status}
                cards={tasks.filter((task) => task.status === status)}
              />
            ))}
          </SMainContent>
        </SMainBlock>
      </Container>
    </SMain>
  )
}

export default Main