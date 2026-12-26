import { useNavigate } from 'react-router-dom'
import { SOverlay, SBlock, STitle, SGroup, SYes, SNo } from './ExitPage.styled'

function ExitPage({ setIsAuth }) {
  const navigate = useNavigate()

  const handleExit = () => {
    localStorage.removeItem('userInfo')
    if (setIsAuth) setIsAuth(false)
    navigate('/login')
  }

  return (
    <SOverlay>
      <SBlock>
        <STitle>Выйти из аккаунта?</STitle>
        <SGroup>
          <SYes type="button" onClick={handleExit}>Да, выйти</SYes>
          <SNo to="/">Нет, остаться</SNo>
        </SGroup>
      </SBlock>
    </SOverlay>
  )
}

export default ExitPage