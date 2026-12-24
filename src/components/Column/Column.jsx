import Card from '../Card/Card'
import { SColumn, STitle, STitleText, SCards } from './Column.styled'

function Column({ title, cards }) {
  return (
    <SColumn>
      <STitle>
        <STitleText>{title}</STitleText>
      </STitle>
      <SCards>
        {cards.map((card) => (
          <Card
            key={card.id}
            id={card.id}
            topic={card.topic}
            title={card.title}
            date={card.date}
          />
        ))}
      </SCards>
    </SColumn>
  )
}

export default Column