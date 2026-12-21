import { useEffect, useState } from 'react'
import Column from '../Column/Column'
import { cardList } from '../../data'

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
    return (
      <p
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontSize: '20px',
          color: '#333',
        }}
      >
        Данные загружаются
      </p>
    )
  }

  return (
    <main className="main">
      <div className="container">
        <div className="main__block">
          <div className="main__content">
            {statuses.map((status) => (
              <Column
                key={status}
                title={status}
                cards={cardList.filter((card) => card.status === status)}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export default Main