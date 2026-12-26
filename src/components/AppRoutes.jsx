import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainPage from '../pages/MainPage'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import ExitPage from '../pages/ExitPage'
import CardPage from '../pages/CardPage'
import AddCardPage from '../pages/AddCardPage'
import NotFoundPage from '../pages/NotFoundPage'
import PrivateRoute from './PrivateRoute'

function AppRoutes() {
  const [isAuth, setIsAuth] = useState(() => Boolean(localStorage.getItem('userInfo')))

  return (
    <Routes>
      <Route element={<PrivateRoute isAuth={isAuth} />}>
        <Route path="/" element={<MainPage />}>
          <Route path="card/add" element={<AddCardPage />} />
          <Route path="card/:id" element={<CardPage />} />
          <Route path="exit" element={<ExitPage setIsAuth={setIsAuth} />} />
        </Route>
      </Route>
      <Route path="/login" element={<LoginPage setIsAuth={setIsAuth} />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default AppRoutes