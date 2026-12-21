import { useEffect, useState } from 'react'
import Column from '../Column/Column'
import Container from '../Container/Container'
import { cardList } from '../../data'
import {
  SMain,
  SMainBlock,
  SMainContent,
  SLoading,
} from './Main.styled'

const statuses = ['Без статуса', 'Нужно сделать', 'В работе', 'Тестирование', 'Готово']

function Main() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <SLoading>Данные загружаются</SLoading>
  }

  return (
    <SMain>
      <Container>
        <SMainBlock>
          <SMainContent>
            {statuses.map((status) => (
              <Column
                key={status}
                title={status}
                cards={cardList.filter((card) => card.status === status)}
              />
            ))}
          </SMainContent>
        </SMainBlock>
      </Container>
    </SMain>
  )
}

export default Main