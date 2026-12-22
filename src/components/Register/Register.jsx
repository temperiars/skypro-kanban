import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  SWrapper, SBlock, STitle, SForm, SInput, SButton, SText, SLink,
} from '../AuthForm/AuthForm.styled'

function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [login, setLogin] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate('/login')
  }

  return (
    <SWrapper>
      <SBlock>
        <STitle>Регистрация</STitle>
        <SForm onSubmit={handleSubmit}>
          <SInput
            type="text"
            placeholder="Имя"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
          <SButton type="submit">Зарегистрироваться</SButton>
          <SText>
            Есть аккаунт? <SLink to="/login">Войдите здесь</SLink>
          </SText>
        </SForm>
      </SBlock>
    </SWrapper>
  )
}

export default Register