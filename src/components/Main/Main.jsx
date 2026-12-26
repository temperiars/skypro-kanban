import { useTasks } from '../../context/useTasks'
import Column from '../Column/Column'
import Container from '../Container/Container'
import { SMain, SMainBlock, SMainContent, SLoading } from './Main.styled'

const statuses = ['Без статуса', 'Нужно сделать', 'В работе', 'Тестирование', 'Готово']

function Main() {
  const { tasks, isLoading, error } = useTasks()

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