import { Link } from 'react-router-dom'
import { SPopUser, SName, SMail, SThemeRow } from './PopUser.styled'
import { SExitBtn } from '../Button/Button.styled'

function PopUser() {
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')

  return (
    <SPopUser>
      <SName>{userInfo.name || 'Ivan Ivanov'}</SName>
      <SMail>{userInfo.login || 'ivan.ivanov@gmail.com'}</SMail>
      <SThemeRow>
        <p>Темная тема</p>
        <input type="checkbox" name="checkbox" />
      </SThemeRow>
      <SExitBtn as={Link} to="/exit">Выйти</SExitBtn>
    </SPopUser>
  )
}

export default PopUser