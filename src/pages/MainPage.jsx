import { Outlet } from 'react-router-dom'
import Header from '../components/Header/Header'
import Main from '../components/Main/Main'

function MainPage() {
  return (
    <>
      <Header />
      <Main />
      <Outlet />
    </>
  )
}

export default MainPage