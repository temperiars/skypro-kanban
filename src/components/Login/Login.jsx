import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  SWrapper, SBlock, STitle, SForm, SInput, SButton, SText, SLink,
} from '../AuthForm/AuthForm.styled'

function Login({ setIsAuth }) {
  const navigate = useNavigate()
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (setIsAuth) setIsAuth(true)
    navigate('/')
  }

  return (
    <SWrapper>
      <SBlock>
        <STitle>Вход</STitle>
        <SForm onSubmit={handleSubmit}>
          <SInput
            type="email"
            placeholder="Эл. почта"
            required
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />
          <SInput
            type="password"
            placeholder="Пароль"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <SButton type="submit">Войти</SButton>
          <SText>
            Нужно зарегистрироваться? <SLink to="/register">Регистрируйтесь здесь</SLink>
          </SText>
        </SForm>
      </SBlock>
    </SWrapper>
  )
}

export default Login