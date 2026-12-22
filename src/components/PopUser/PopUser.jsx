import { Link } from 'react-router-dom'
import { SPopUser, SName, SMail, SThemeRow } from './PopUser.styled'
import { SExitBtn } from '../Button/Button.styled'

function PopUser() {
  return (
    <SPopUser>
      <SName>Ivan Ivanov</SName>
      <SMail>ivan.ivanov@gmail.com</SMail>
      <SThemeRow>
        <p>Темная тема</p>
        <input type="checkbox" name="checkbox" />
      </SThemeRow>
      <SExitBtn as={Link} to="/exit">Выйти</SExitBtn>
    </SPopUser>
  )
}

export default PopUser