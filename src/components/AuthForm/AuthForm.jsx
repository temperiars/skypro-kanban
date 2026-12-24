import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signIn, signUp } from '../../services/auth'
import {
  SWrapper, SBlock, STitle, SForm, SInput, SButton, SText, SLink, SError,
} from './AuthForm.styled'

function AuthForm({ isSignUp, setIsAuth }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ name: '', login: '', password: '' })
  const [errors, setErrors] = useState({ name: false, login: false, password: false })
  const [error, setError] = useState('')

  const validateForm = () => {
    const newErrors = { name: false, login: false, password: false }
    let isValid = true

    if (isSignUp && !formData.name.trim()) {
      newErrors.name = true
      isValid = false
    }
    if (!formData.login.trim()) {
      newErrors.login = true
      isValid = false
    }
    if (!formData.password.trim()) {
      newErrors.password = true
      isValid = false
    }

    setErrors(newErrors)
    if (!isValid) {
      setError(
        isSignUp
          ? 'Введенные вами данные не корректны. Чтобы завершить регистрацию, заполните все поля в форме.'
          : 'Введенные вами данные не распознаны. Проверьте свой логин и пароль и повторите попытку входа.'
      )
    }
    return isValid
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    setErrors({ ...errors, [name]: false })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateForm()) return

    try {
      const data = !isSignUp
        ? await signIn({ login: formData.login, password: formData.password })
        : await signUp(formData)

      if (data) {
        if (isSignUp) {
          navigate('/login')
          return
        }
        localStorage.setItem('userInfo', JSON.stringify(data))
        if (setIsAuth) setIsAuth(true)
        navigate('/')
      }
    } catch {
  setErrors({ ...errors, login: true, password: true })
  setError(
    isSignUp
      ? 'Введенные вами данные не корректны. Чтобы завершить регистрацию, заполните все поля в форме.'
      : 'Введенные вами данные не распознаны. Проверьте свой логин и пароль и повторите попытку входа.'
  )
}
}

  return (
    <SWrapper>
      <SBlock>
        <STitle>{isSignUp ? 'Регистрация' : 'Вход'}</STitle>
        <SForm onSubmit={handleSubmit}>
          {isSignUp && (
            <SInput
              type="text"
              name="name"
              placeholder="Имя"
              value={formData.name}
              onChange={handleChange}
              $error={errors.name}
            />
          )}
          <SInput
            type="text"
            name="login"
            placeholder="Эл. почта"
            value={formData.login}
            onChange={handleChange}
            $error={errors.login}
          />
          <SInput
            type="password"
            name="password"
            placeholder="Пароль"
            value={formData.password}
            onChange={handleChange}
            $error={errors.password}
          />
          {error && <SError>{error}</SError>}
          <SButton type="submit">{isSignUp ? 'Зарегистрироваться' : 'Войти'}</SButton>
          {!isSignUp ? (
            <SText>Нужно зарегистрироваться? <SLink to="/register">Регистрируйтесь здесь</SLink></SText>
          ) : (
            <SText>Есть аккаунт? <SLink to="/login">Войдите здесь</SLink></SText>
          )}
        </SForm>
      </SBlock>
    </SWrapper>
  )
}

export default AuthForm