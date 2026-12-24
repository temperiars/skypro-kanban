import { useState } from 'react'
import { Link } from 'react-router-dom'
import PopUser from '../PopUser/PopUser'
import Container from '../Container/Container'
import { SMainNewBtn } from '../Button/Button.styled'
import { SHeader, SHeaderBlock, SLogo, SNav, SUser } from './Header.styled'

function Header() {
  const [isUserOpen, setIsUserOpen] = useState(false)
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}')

  const toggleUser = () => setIsUserOpen((prev) => !prev)

  return (
    <SHeader>
      <Container>
        <SHeaderBlock>
          <SLogo>
            <a href="#" target="_self">
              <img src="/images/logo.png" alt="logo" />
            </a>
          </SLogo>
          <SNav>
            <SMainNewBtn as={Link} to="/card/add" id="btnMainNew">
              Создать новую задачу
            </SMainNewBtn>
            <SUser
              href="#"
              onClick={(e) => {
                e.preventDefault()
                toggleUser()
              }}
            >
              {userInfo.name || 'Ivan Ivanov'}
            </SUser>
            {isUserOpen && <PopUser />}
          </SNav>
        </SHeaderBlock>
      </Container>
    </SHeader>
  )
}

export default Header 