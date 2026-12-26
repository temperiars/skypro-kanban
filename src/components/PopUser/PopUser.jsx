import { Link } from 'react-router-dom'
import { SPopUser, SName, SMail, SThemeRow } from './PopUser.styled'
import { SExitBtn } from '../Button/Button.styled'
import { useAuth } from '../../context/useAuth'
function PopUser() {
  const { user } = useAuth()

  return (
    <SPopUser>
      <SName>{user?.name || 'Ivan Ivanov'}</SName>
      <SMail>{user?.login || 'ivan.ivanov@gmail.com'}</SMail>
      <SThemeRow>
        <p>Темная тема</p>
        <input type="checkbox" name="checkbox" />
      </SThemeRow>
      <SExitBtn as={Link} to="/exit">Выйти</SExitBtn>
    </SPopUser>
  )
}

export default PopUser