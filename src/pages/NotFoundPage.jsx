import { SWrapper, STitle, SText, SLink } from './NotFoundPage.styled'

function NotFoundPage() {
  return (
    <SWrapper>
      <STitle>404</STitle>
      <SText>Страница не найдена</SText>
      <SLink to="/">Вернуться на главную</SLink>
    </SWrapper>
  )
}

export default NotFoundPage