import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { SOverlay, SBlock, STitle, SGroup, SYes, SNo } from './ExitPage.styled'

function ExitPage() {
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const handleExit = () => {
    signOut()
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